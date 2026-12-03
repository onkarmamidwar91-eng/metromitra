(() => {
  const LANG_LOCALE = { en: 'en-IN', hi: 'hi-IN', mr: 'mr-IN' };

  const UI_TEXT = {
    en: {
      subtitle: 'A live audio companion for Pune riders — stories, landmarks, and local food along Civil Court to Maan, Hinjewadi.',
      langHeading: 'Choose your language',
      startRide: 'Start ride',
      startHint: 'Uses GPS to follow your train',
      simRide: 'Simulate ride',
      simHint: 'Auto-advances every 20s (no GPS needed)',
      footerNote: 'Works underground too — narrations cache as you ride.',
      currentLabel: 'CURRENT STATION',
      nextLabel: 'NEXT',
      terminal: 'Terminal station',
      towardsMaan: 'Towards Maan →',
      towardsCivil: '← Towards Civil Court',
      play: 'Play',
      pause: 'Pause',
      skip: 'Skip',
      nextStation: 'Next station →',
      askBtn: 'Ask about this place',
      askTitle: 'Ask about this place',
      askPlaceholder: 'Ask about local history, food, or landmarks...',
      speak: 'Speak',
      listening: 'Listening...',
      addPhoto: 'Add photo',
      askSubmit: 'Ask Gemini',
      asking: 'Thinking...',
      listen: '🔊 Listen',
      loadingNarration: 'Preparing your local story...',
      gpsSearching: 'Locating train...',
      gpsWeak: 'GPS weak / underground — use Next station'
    },
    hi: {
      subtitle: 'पुणे मेट्रो यात्रियों के लिए लाइव ऑडियो साथी — सिविल कोर्ट से मान, हिंजेवाड़ी तक इतिहास, दर्शनीय स्थल और स्थानीय स्वाद।',
      langHeading: 'अपनी भाषा चुनें',
      startRide: 'राइड शुरू करें',
      startHint: 'GPS से आपकी ट्रेन को ट्रैक करता है',
      simRide: 'सिमुलेट राइड (डेमो)',
      simHint: 'हर 20 सेकंड में अगला स्टेशन (GPS की ज़रूरत नहीं)',
      footerNote: 'अंडरग्राउंड में भी काम करता है — कहानियाँ कैश हो जाती हैं।',
      currentLabel: 'वर्तमान स्टेशन',
      nextLabel: 'अगला',
      terminal: 'अंतिम स्टेशन',
      towardsMaan: 'मान की ओर →',
      towardsCivil: '← सिविल कोर्ट की ओर',
      play: 'चलाएं',
      pause: 'रोकें',
      skip: 'स्किप',
      nextStation: 'अगला स्टेशन →',
      askBtn: 'इस जगह के बारे में पूछें',
      askTitle: 'इस जगह के बारे में पूछें',
      askPlaceholder: 'इतिहास, खाने या आसपास की जगहों के बारे में पूछें...',
      speak: 'बोलें',
      listening: 'सुन रहा हूँ...',
      addPhoto: 'फ़ोटो जोड़ें',
      askSubmit: 'जेमिनी से पूछें',
      asking: 'सोच रहा हूँ...',
      listen: '🔊 सुनें',
      loadingNarration: 'आपके लिए कहानी तैयार हो रही है...',
      gpsSearching: 'लोकेशन खोजी जा रही है...',
      gpsWeak: 'GPS कमजोर है — अगला स्टेशन बटन इस्तेमाल करें'
    },
    mr: {
      subtitle: 'पुणे मेट्रो प्रवाशांसाठी थेट ऑडिओ सोबती — सिव्हिल कोर्ट ते मान, हिंजवडी दरम्यानचा इतिहास, ठिकाणे आणि स्थानिक खाद्यसंस्कृती.',
      langHeading: 'तुमची भाषा निवडा',
      startRide: 'प्रवास सुरू करा',
      startHint: 'GPS वापरून तुमची मेट्रो ट्रॅक करते',
      simRide: 'सिम्युलेट राइड (डेमो)',
      simHint: 'दर २० सेकंदांनी पुढील स्थानक (GPS शिवाय)',
      footerNote: 'भूमिगत मार्गातही चालते — माहिती सेव्ह राहते.',
      currentLabel: 'सध्याचे स्थानक',
      nextLabel: 'पुढील',
      terminal: 'शेवटचे स्थानक',
      towardsMaan: 'मानच्या दिशेने →',
      towardsCivil: '← सिव्हिल कोर्टच्या दिशेने',
      play: 'ऐका',
      pause: 'थांबवा',
      skip: 'पुढे जा',
      nextStation: 'पुढील स्थानक →',
      askBtn: 'या ठिकाणाबद्दल विचारा',
      askTitle: 'या ठिकाणाबद्दल विचारा',
      askPlaceholder: 'इतिहास, खाद्यपदार्थ किंवा जवळच्या ठिकाणांबद्दल विचारा...',
      speak: 'बोला',
      listening: 'ऐकत आहे...',
      addPhoto: 'फोटो जोडा',
      askSubmit: 'जेमिनीला विचारा',
      asking: 'विचार करत आहे...',
      listen: '🔊 ऐका',
      loadingNarration: 'तुमच्यासाठी स्थानिक माहिती तयार होत आहे...',
      gpsSearching: 'लोकेशन शोधत आहे...',
      gpsWeak: 'GPS सिग्नल कमी आहे — पुढील स्थानक वापरा'
    }
  };

  const state = {
    stations: [],
    lang: sessionStorage.getItem('mml:lang') || 'en',
    mode: 'idle', // 'idle' | 'gps' | 'demo'
    currentIndex: 0,
    direction: 1, // 1 = towards Maan, -1 = towards Civil Court
    visited: new Set(),
    currentNarration: '',
    isSpeaking: false,
    isPaused: false,
    demoTimer: null,
    demoCountdown: 20,
    watchId: null,
    lastGpsIndex: null,
    photoBase64: '',
    photoMimeType: '',
    fetchSeq: 0
  };

  if (!UI_TEXT[state.lang]) state.lang = 'en';

  // DOM refs
  const homeScreen = document.getElementById('home-screen');
  const rideScreen = document.getElementById('ride-screen');
  const langBtns = document.querySelectorAll('.lang-btn');
  const pillLangBtns = document.querySelectorAll('.pill-lang');
  const startRideBtn = document.getElementById('start-ride-btn');
  const simRideBtn = document.getElementById('simulate-ride-btn');
  const backHomeBtn = document.getElementById('back-home-btn');
  const modeBadge = document.getElementById('mode-badge');
  const stopCounter = document.getElementById('stop-counter');
  const directionBtn = document.getElementById('direction-btn');
  const progressTrack = document.getElementById('progress-track');
  const currentStationName = document.getElementById('current-station-name');
  const nextStationName = document.getElementById('next-station-name');
  const narrationStatus = document.getElementById('narration-status');
  const gpsStatus = document.getElementById('gps-status');
  const narrationText = document.getElementById('narration-text');
  const playPauseBtn = document.getElementById('play-pause-btn');
  const playPauseIcon = document.getElementById('play-pause-icon');
  const playPauseLabel = document.getElementById('play-pause-label');
  const skipBtn = document.getElementById('skip-btn');
  const nextStationBtn = document.getElementById('next-station-btn');

  // Ask modal DOM
  const openAskBtn = document.getElementById('open-ask-btn');
  const askModal = document.getElementById('ask-modal');
  const closeAskBtn = document.getElementById('close-ask-btn');
  const askStationContext = document.getElementById('ask-station-context');
  const askForm = document.getElementById('ask-form');
  const askInput = document.getElementById('ask-input');
  const charCount = document.getElementById('char-count');
  const voiceAskBtn = document.getElementById('voice-ask-btn');
  const voiceAskLabel = document.getElementById('voice-ask-label');
  const photoInput = document.getElementById('photo-input');
  const photoPreviewWrap = document.getElementById('photo-preview-wrap');
  const photoPreview = document.getElementById('photo-preview');
  const removePhotoBtn = document.getElementById('remove-photo-btn');
  const submitAskBtn = document.getElementById('submit-ask-btn');
  const askAnswerBox = document.getElementById('ask-answer-box');
  const askAnswerText = document.getElementById('ask-answer-text');
  const speakAnswerBtn = document.getElementById('speak-answer-btn');

  // Initialize Speech Recognition if supported
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition) {
    voiceAskBtn.hidden = false;
  }

  function t(key) {
    return (UI_TEXT[state.lang] && UI_TEXT[state.lang][key]) || UI_TEXT.en[key] || key;
  }

  function applyLanguageUI() {
    sessionStorage.setItem('mml:lang', state.lang);
    document.documentElement.lang = state.lang;

    langBtns.forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.setAttribute('aria-checked', active ? 'true' : 'false');
    });
    pillLangBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });

    document.getElementById('home-subtitle').textContent = t('subtitle');
    document.getElementById('lang-heading').textContent = t('langHeading');
    document.getElementById('start-ride-label').textContent = t('startRide');
    document.getElementById('start-ride-hint').textContent = t('startHint');
    document.getElementById('simulate-ride-label').textContent = t('simRide');
    document.getElementById('simulate-ride-hint').textContent = t('simHint');
    document.getElementById('home-footer-note').textContent = t('footerNote');

    document.getElementById('current-label').textContent = t('currentLabel');
    document.getElementById('next-label').textContent = t('nextLabel');
    skipBtn.textContent = t('skip');
    nextStationBtn.textContent = t('nextStation');
    document.getElementById('ask-btn-label').textContent = t('askBtn');
    document.getElementById('ask-modal-title').textContent = t('askTitle');
    askInput.placeholder = t('askPlaceholder');
    voiceAskLabel.textContent = t('speak');
    document.getElementById('photo-ask-label').textContent = t('addPhoto');
    submitAskBtn.textContent = t('askSubmit');
    speakAnswerBtn.textContent = t('listen');

    updateStationDisplay();
    updatePlayPauseButton();
  }

  function stopSpeech() {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_err) {
        // Ignore browser quirks
      }
    }
    state.isSpeaking = false;
    state.isPaused = false;
    updatePlayPauseButton();
  }

  function pickVoice(langCode) {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const target = LANG_LOCALE[langCode] || 'en-IN';
    const prefix = target.split('-')[0];
    return (
      voices.find((v) => v.lang.toLowerCase() === target.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ||
      null
    );
  }

  function speakText(text) {
    if (!text || !('speechSynthesis' in window)) return;
    stopSpeech();

    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = LANG_LOCALE[state.lang] || 'en-IN';
      const voice = pickVoice(state.lang);
      if (voice) utterance.voice = voice;
      utterance.rate = 0.98;

      utterance.onstart = () => {
        state.isSpeaking = true;
        state.isPaused = false;
        updatePlayPauseButton();
      };
      utterance.onend = () => {
        state.isSpeaking = false;
        state.isPaused = false;
        updatePlayPauseButton();
      };
      utterance.onerror = () => {
        state.isSpeaking = false;
        state.isPaused = false;
        updatePlayPauseButton();
      };

      window.speechSynthesis.speak(utterance);
      state.isSpeaking = true;
      state.isPaused = false;
      updatePlayPauseButton();
    } catch (_err) {
      state.isSpeaking = false;
      state.isPaused = false;
      updatePlayPauseButton();
    }
  }

  function togglePlayPause() {
    if (!('speechSynthesis' in window)) return;
    if (state.isSpeaking && !state.isPaused) {
      try {
        window.speechSynthesis.pause();
        state.isPaused = true;
      } catch (_err) {
        stopSpeech();
      }
    } else if (state.isSpeaking && state.isPaused) {
      try {
        window.speechSynthesis.resume();
        state.isPaused = false;
      } catch (_err) {
        speakText(state.currentNarration);
      }
    } else if (state.currentNarration) {
      speakText(state.currentNarration);
    }
    updatePlayPauseButton();
  }

  function updatePlayPauseButton() {
    if (state.isSpeaking && !state.isPaused) {
      playPauseIcon.textContent = '⏸';
      playPauseLabel.textContent = t('pause');
    } else {
      playPauseIcon.textContent = '▶';
      playPauseLabel.textContent = t('play');
    }
  }

  function getNextIndex() {
    const next = state.currentIndex + state.direction;
    if (next < 0 || next >= state.stations.length) return null;
    return next;
  }

  function renderProgressTrack() {
    progressTrack.innerHTML = '';
    state.stations.forEach((station, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'progress-dot';
      dot.title = `${station.order}. ${station.name}`;
      dot.setAttribute('aria-label', `Jump to ${station.name}`);
      if (state.visited.has(idx)) dot.classList.add('visited');
      if (idx === state.currentIndex) dot.classList.add('current');
      dot.addEventListener('click', () => {
        goToStation(idx, true);
      });
      progressTrack.appendChild(dot);
    });
  }

  function updateStationDisplay() {
    if (!state.stations.length) return;
    const current = state.stations[state.currentIndex];
    const nextIdx = getNextIndex();
    const next = nextIdx !== null ? state.stations[nextIdx] : null;

    currentStationName.textContent = current.name;
    nextStationName.textContent = next ? next.name : t('terminal');
    stopCounter.textContent = `Stop ${current.order} of ${state.stations.length}`;
    directionBtn.textContent = state.direction === 1 ? t('towardsMaan') : t('towardsCivil');

    renderProgressTrack();
  }

  function setStatusPill(text, kind) {
    narrationStatus.textContent = text;
    narrationStatus.className = 'status-pill';
    if (kind) narrationStatus.classList.add(kind);
  }

  async function loadNarration(autoPlay) {
    if (!state.stations.length) return;
    const current = state.stations[state.currentIndex];
    const nextIdx = getNextIndex();
    const nextName = nextIdx !== null ? state.stations[nextIdx].name : '';
    const cacheKey = `mml:narration:${current.order}:${state.lang}`;

    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      state.currentNarration = cached;
      narrationText.textContent = cached;
      setStatusPill('Cached', 'live');
      if (autoPlay) speakText(cached);
      return;
    }

    const seq = ++state.fetchSeq;
    setStatusPill('Loading...', '');
    narrationText.textContent = t('loadingNarration');

    try {
      const res = await fetch('/api/narrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stationOrder: current.order,
          lang: state.lang,
          nextStationName: nextName
        })
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (seq !== state.fetchSeq) return; // Stale response

      state.currentNarration = data.narration;
      narrationText.textContent = data.narration;

      if (data.fallback) {
        setStatusPill('Offline fallback', 'fallback');
      } else {
        sessionStorage.setItem(cacheKey, data.narration);
        setStatusPill(data.cached ? 'Cached' : 'Live Gemini', 'live');
      }

      if (autoPlay) speakText(data.narration);
    } catch (_err) {
      if (seq !== state.fetchSeq) return;
      const emergency = `Passing ${current.name}. Enjoy the Pune Metro ride!`;
      state.currentNarration = emergency;
      narrationText.textContent = emergency;
      setStatusPill('Offline fallback', 'fallback');
      if (autoPlay) speakText(emergency);
    }
  }

  function goToStation(index, autoPlay = true) {
    if (index < 0 || index >= state.stations.length) return;
    stopSpeech();
    state.currentIndex = index;
    state.visited.add(index);
    updateStationDisplay();
    if (state.mode === 'demo') {
      state.demoCountdown = 20;
      updateModeBadge();
    }
    loadNarration(autoPlay);
  }

  function advanceNextStation() {
    let nextIdx = getNextIndex();
    if (nextIdx === null) {
      // Reverse direction at terminal so continuous demo/ride loops smoothly
      state.direction *= -1;
      nextIdx = getNextIndex();
    }
    if (nextIdx !== null) {
      goToStation(nextIdx, true);
    }
  }

  function updateModeBadge() {
    if (state.mode === 'demo') {
      modeBadge.textContent = `Demo • ${state.demoCountdown}s`;
    } else if (state.mode === 'gps') {
      modeBadge.textContent = 'GPS Live';
    } else {
      modeBadge.textContent = 'Ready';
    }
  }

  function stopBackgroundTimers() {
    if (state.demoTimer) {
      clearInterval(state.demoTimer);
      state.demoTimer = null;
    }
    if (state.watchId !== null && navigator.geolocation) {
      navigator.geolocation.clearWatch(state.watchId);
      state.watchId = null;
    }
  }

  function showScreen(screenName) {
    const isHome = screenName === 'home';
    homeScreen.classList.toggle('active', isHome);
    homeScreen.hidden = !isHome;
    rideScreen.classList.toggle('active', !isHome);
    rideScreen.hidden = isHome;
  }

  function haversineMeters(lat1, lon1, lat2, lon2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371000;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(a));
  }

  function startGpsMode() {
    stopBackgroundTimers();
    state.mode = 'gps';
    state.visited.clear();
    state.lastGpsIndex = null;
    showScreen('ride');
    updateModeBadge();
    gpsStatus.textContent = t('gpsSearching');

    goToStation(0, true);

    if (!('geolocation' in navigator)) {
      gpsStatus.textContent = t('gpsWeak');
      return;
    }

    state.watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        let bestIdx = 0;
        let bestDist = Infinity;

        state.stations.forEach((st, idx) => {
          const d = haversineMeters(latitude, longitude, st.lat, st.lng);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = idx;
          }
        });

        gpsStatus.textContent = `~${Math.round(bestDist)}m to ${state.stations[bestIdx].name}`;

        if (state.lastGpsIndex !== null && bestIdx !== state.lastGpsIndex) {
          state.direction = bestIdx > state.lastGpsIndex ? 1 : -1;
        }
        state.lastGpsIndex = bestIdx;

        if (bestIdx !== state.currentIndex && bestDist < 800) {
          goToStation(bestIdx, true);
        }
      },
      () => {
        gpsStatus.textContent = t('gpsWeak');
      },
      {
        enableHighAccuracy: true,
        maximumAge: 10000,
        timeout: 10000
      }
    );
  }

  function startDemoMode() {
    stopBackgroundTimers();
    state.mode = 'demo';
    state.direction = 1;
    state.visited.clear();
    state.demoCountdown = 20;
    gpsStatus.textContent = 'Simulated train';
    showScreen('ride');
    updateModeBadge();

    goToStation(0, true);

    state.demoTimer = setInterval(() => {
      state.demoCountdown -= 1;
      if (state.demoCountdown <= 0) {
        advanceNextStation();
      } else {
        updateModeBadge();
      }
    }, 1000);
  }

  // Photo resize helper for fast mobile uploads
  function resizeImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 800;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
          resolve({
            dataUrl,
            base64: dataUrl.split(',')[1],
            mimeType: 'image/jpeg'
          });
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function clearPhoto() {
    state.photoBase64 = '';
    state.photoMimeType = '';
    photoInput.value = '';
    photoPreview.src = '';
    photoPreviewWrap.hidden = true;
  }

  // Event listeners
  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      applyLanguageUI();
    });
  });

  pillLangBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const newLang = btn.dataset.lang;
      if (newLang === state.lang) return;
      state.lang = newLang;
      stopSpeech();
      applyLanguageUI();
      loadNarration(true);
    });
  });

  startRideBtn.addEventListener('click', startGpsMode);
  simRideBtn.addEventListener('click', startDemoMode);

  backHomeBtn.addEventListener('click', () => {
    stopBackgroundTimers();
    stopSpeech();
    state.mode = 'idle';
    showScreen('home');
  });

  directionBtn.addEventListener('click', () => {
    state.direction *= -1;
    updateStationDisplay();
  });

  playPauseBtn.addEventListener('click', togglePlayPause);
  skipBtn.addEventListener('click', stopSpeech);
  nextStationBtn.addEventListener('click', advanceNextStation);

  // Ask modal handlers
  openAskBtn.addEventListener('click', () => {
    const current = state.stations[state.currentIndex];
    askStationContext.textContent = current ? `Near: ${current.name}` : 'Pune Metro Line 3';
    askAnswerBox.hidden = true;
    askModal.hidden = false;
    askInput.focus();
  });

  closeAskBtn.addEventListener('click', () => {
    askModal.hidden = true;
  });

  askModal.addEventListener('click', (e) => {
    if (e.target === askModal) askModal.hidden = true;
  });

  askInput.addEventListener('input', () => {
    charCount.textContent = `${askInput.value.length}/300`;
  });

  if (SpeechRecognition) {
    voiceAskBtn.addEventListener('click', () => {
      const recognition = new SpeechRecognition();
      recognition.lang = LANG_LOCALE[state.lang] || 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      voiceAskLabel.textContent = t('listening');
      voiceAskBtn.disabled = true;

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        askInput.value = transcript.slice(0, 300);
        charCount.textContent = `${askInput.value.length}/300`;
      };
      recognition.onerror = () => {};
      recognition.onend = () => {
        voiceAskLabel.textContent = t('speak');
        voiceAskBtn.disabled = false;
      };
      recognition.start();
    });
  }

  photoInput.addEventListener('change', async () => {
    const file = photoInput.files?.[0];
    if (!file) return;
    try {
      const resized = await resizeImageFile(file);
      state.photoBase64 = resized.base64;
      state.photoMimeType = resized.mimeType;
      photoPreview.src = resized.dataUrl;
      photoPreviewWrap.hidden = false;
    } catch (_err) {
      clearPhoto();
    }
  });

  removePhotoBtn.addEventListener('click', clearPhoto);

  askForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const question = askInput.value.trim();
    if (!question && !state.photoBase64) return;

    const current = state.stations[state.currentIndex];
    submitAskBtn.disabled = true;
    submitAskBtn.textContent = t('asking');
    askAnswerBox.hidden = true;

    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stationName: current ? current.name : 'Pune Metro Line 3',
          lang: state.lang,
          question,
          imageBase64: state.photoBase64 || undefined,
          imageMimeType: state.photoMimeType || undefined
        })
      });
      const data = await res.json();
      askAnswerText.textContent = data.answer || data.error || 'No answer available.';
      askAnswerBox.hidden = false;
    } catch (_err) {
      askAnswerText.textContent = 'Could not reach the server right now. Please try again.';
      askAnswerBox.hidden = false;
    } finally {
      submitAskBtn.disabled = false;
      submitAskBtn.textContent = t('askSubmit');
    }
  });

  speakAnswerBtn.addEventListener('click', () => {
    if (askAnswerText.textContent) {
      speakText(askAnswerText.textContent);
    }
  });

  // Boot
  async function init() {
    applyLanguageUI();
    try {
      const res = await fetch('/api/stations');
      const data = await res.json();
      state.stations = data.stations || [];
      updateStationDisplay();
    } catch (_err) {
      narrationText.textContent = 'Failed to load station list. Please refresh.';
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
  }

  init();
})();
