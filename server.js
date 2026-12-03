const fs = require('fs');
const path = require('path');
const express = require('express');
const rateLimit = require('express-rate-limit');
const { getFallbackNarration, getAskFallback } = require('./fallbacks');

const app = express();
const PORT = Number(process.env.PORT) || 8080;
const GEMINI_API_KEY = (process.env.GEMINI_API_KEY || '').trim();
const GEMINI_MODELS = [
  process.env.GEMINI_MODEL || 'gemini-3.8-flash',
  'gemini-3.5-flash-lite',
  'gemini-flash-latest'
];
const GEMINI_TIMEOUT_MS = 8000;

const LANG_NAMES = {
  en: 'English',
  hi: 'Hindi (Devanagari script)',
  mr: 'Marathi (Devanagari script)'
};

const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_QUESTION_LEN = 300;
const MAX_IMAGE_BASE64_LEN = 2 * 1024 * 1024; // ~1.5MB binary

// Load stations once at startup
const stationsPath = path.join(__dirname, 'stations.json');
const stations = JSON.parse(fs.readFileSync(stationsPath, 'utf8'));
const stationByOrder = new Map(stations.map((s) => [s.order, s]));

// In-memory cache: `${stationOrder}:${lang}` -> string
const narrationCache = new Map();

// Trust proxy for Cloud Run rate limiting accuracy
app.set('trust proxy', 1);

app.use(express.json({ limit: '3mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 35,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please wait a moment.' }
});
app.use('/api/', apiLimiter);

function normalizeLang(lang) {
  return Object.prototype.hasOwnProperty.call(LANG_NAMES, lang) ? lang : 'en';
}

async function callGemini(parts, systemInstruction) {
  if (!GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY not configured');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), GEMINI_TIMEOUT_MS);

  try {
    let lastErr;
    for (const model of GEMINI_MODELS) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemInstruction }]
          },
          contents: [
            {
              role: 'user',
              parts
            }
          ],
          generationConfig: {
            temperature: 0.6,
            maxOutputTokens: 260
          }
        })
      });

      if (!response.ok) {
        const errText = await response.text().catch(() => '');
        lastErr = new Error(`Gemini HTTP ${response.status} (${model}): ${errText.slice(0, 120)}`);
        if (response.status === 404 || response.status === 503 || response.status === 429) continue;
        throw lastErr;
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || '')
        .join(' ')
        .trim();

      if (!text) {
        throw new Error('Empty Gemini response');
      }
      return text;
    }
    throw lastErr || new Error('No Gemini model available');
  } finally {
    clearTimeout(timer);
  }
}

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/stations', (_req, res) => {
  res.json({ stations });
});

app.post('/api/narrate', async (req, res) => {
  const order = Number(req.body?.stationOrder);
  const lang = normalizeLang(req.body?.lang);
  const nextStationName = typeof req.body?.nextStationName === 'string'
    ? req.body.nextStationName.slice(0, 100).trim()
    : '';
  const simulateFailure = Boolean(req.body?.simulateFailure);

  const station = stationByOrder.get(order);
  if (!station) {
    return res.status(400).json({ error: 'Invalid stationOrder.' });
  }

  const cacheKey = `${station.order}:${lang}`;
  if (!simulateFailure && narrationCache.has(cacheKey)) {
    return res.json({
      stationOrder: station.order,
      stationName: station.name,
      lang,
      narration: narrationCache.get(cacheKey),
      cached: true,
      fallback: false
    });
  }

  const langLabel = LANG_NAMES[lang];
  const systemInstruction = [
    'You are Metro Memory Lane, a warm, curious local friend narrating a live audio tour for Pune Metro Line 3 riders.',
    `Respond ONLY in ${langLabel}. Do not mix in other languages unless it is a proper place name.`,
    'Keep the script vivid, friendly, and UNDER 100 words (about 40 seconds spoken).',
    'Include nearby history, landmarks, or culture, plus ONE local food stop or short walk within 10 minutes of the station.',
    'STRICT ACCURACY RULE: Only state well-known facts. If unsure, say "locals say" or skip the claim. Never invent dates, names, or numbers. No long lists or bullet points.'
  ].join(' ');

  const directionNote = nextStationName
    ? ` The train is heading toward ${nextStationName}.`
    : '';
  const userPrompt = `Narrate the area around Pune Metro station "${station.name}" (Stop ${station.order} of ${stations.length} on Line 3 between Civil Court and Maan, Hinjewadi).${directionNote}`;

  try {
    if (simulateFailure) {
      throw new Error('Simulated Gemini failure');
    }
    const narration = await callGemini([{ text: userPrompt }], systemInstruction);
    narrationCache.set(cacheKey, narration);
    return res.json({
      stationOrder: station.order,
      stationName: station.name,
      lang,
      narration,
      cached: false,
      fallback: false
    });
  } catch (err) {
    console.warn(`Narrate fallback for station ${station.order} (${lang}):`, err.message);
    const fallbackText = getFallbackNarration(station, lang);
    return res.json({
      stationOrder: station.order,
      stationName: station.name,
      lang,
      narration: fallbackText,
      cached: false,
      fallback: true
    });
  }
});

app.post('/api/ask', async (req, res) => {
  const lang = normalizeLang(req.body?.lang);
  const rawQuestion = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
  const stationName = typeof req.body?.stationName === 'string'
    ? req.body.stationName.slice(0, 100).trim()
    : 'Pune Metro Line 3';
  const imageBase64 = typeof req.body?.imageBase64 === 'string' ? req.body.imageBase64.trim() : '';
  const imageMimeType = typeof req.body?.imageMimeType === 'string' ? req.body.imageMimeType.trim() : '';

  if (!rawQuestion && !imageBase64) {
    return res.status(400).json({ error: 'Please enter a question or upload a photo.' });
  }
  if (rawQuestion.length > MAX_QUESTION_LEN) {
    return res.status(400).json({ error: `Question must be ${MAX_QUESTION_LEN} characters or fewer.` });
  }
  if (imageBase64) {
    if (!ALLOWED_IMAGE_TYPES.has(imageMimeType)) {
      return res.status(400).json({ error: 'Unsupported image type. Use JPEG, PNG, or WebP.' });
    }
    if (imageBase64.length > MAX_IMAGE_BASE64_LEN) {
      return res.status(400).json({ error: 'Image is too large. Please use a smaller photo.' });
    }
  }

  const langLabel = LANG_NAMES[lang];
  const systemInstruction = [
    'You are Metro Memory Lane, a warm, curious local friend helping a Pune Metro rider.',
    `Respond ONLY in ${langLabel}.`,
    'Answer in UNDER 60 words.',
    'STRICT ACCURACY RULE: Only state well-known facts. If unsure, say "locals say" or skip the claim. Never invent dates, names, or numbers.',
    'If the question is off-topic (not about Pune, the metro ride, local culture, food, landmarks, or the uploaded photo), politely refuse and steer back to the ride and Pune.'
  ].join(' ');

  const promptText = rawQuestion
    ? `Current station: ${stationName}. Rider question: ${rawQuestion}`
    : `Current station: ${stationName}. The rider shared this photo from the metro. Briefly describe what stands out or connect it to Pune if recognizable.`;

  const parts = [{ text: promptText }];
  if (imageBase64 && imageMimeType) {
    parts.push({
      inlineData: {
        mimeType: imageMimeType,
        data: imageBase64
      }
    });
  }

  try {
    const answer = await callGemini(parts, systemInstruction);
    return res.json({
      answer,
      lang,
      fallback: false
    });
  } catch (err) {
    console.warn(`Ask fallback (${lang}):`, err.message);
    return res.json({
      answer: getAskFallback(lang),
      lang,
      fallback: true
    });
  }
});

app.listen(PORT, () => {
  console.log(`Metro Memory Lane running on http://localhost:${PORT}`);
});
