# Metro Memory Lane

A mobile-first live audio tour for Pune Metro Line 3 riders (Civil Court / District Court ↔ Maan, Hinjewadi) in **English**, **Hindi**, and **Marathi**.

## Features

- **Multilingual Audio Tour**: Switch seamlessly between English, Hindi (`हिन्दी`), and Marathi (`मराठी`) on the home screen or mid-ride.
- **GPS Ride Mode**: Uses the browser Geolocation API to detect the nearest upcoming station and direction of travel, with graceful underground fallback.
- **Simulate Ride (Demo Mode)**: Automatically steps through all 23 stations every 20 seconds with a manual **Next station** button—no GPS required.
- **On-Demand Local Q&A**: Ask questions by typing, speaking (Web Speech Recognition where supported), or uploading a photo, answered by Gemini in under 60 words.
- **Fast Caching & Offline Fallback**: Server-side in-memory cache + client `sessionStorage` cache for instant repeat plays, plus pre-written fallback lines per station if Gemini is unreachable or takes over 8 seconds.
- **One-Handed Mobile UI**: High-contrast dark theme, large readable typography, Play/Pause and Skip controls, and a 23-station route progress line.

## Tech Stack

- **Backend**: Node.js 20, Express, `express-rate-limit`, Gemini API (`gemini-2.5-flash`)
- **Frontend**: Vanilla HTML, CSS, JavaScript, Web Speech API (`speechSynthesis` & `SpeechRecognition`), Geolocation API
- **Deployment**: Docker (`node:20-slim`, non-root `node` user) on Google Cloud Run

## Local Run Steps

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/onkarmamidwar91-eng/metromitra.git
   cd metromitra
   npm install
   ```
2. Set your Gemini API key (get one from Google AI Studio):
   ```bash
   cp .env.example .env
   # Export GEMINI_API_KEY in your shell, or run:
   GEMINI_API_KEY=your_key_here npm start
   ```
3. Open `http://localhost:8080` in your browser (or mobile device).

> Note: Station coordinates in `stations.json` are marked with `TODO verify` where exact platform coordinates should be confirmed against official PMRDA surveys.

## Deploy to Google Cloud Run

Deploy directly from source using the Google Cloud CLI:

```bash
gcloud run deploy metro-memory-lane \
  --source . \
  --region asia-south1 \
  --platform managed \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

> **Important for Hackathon Judging**: Keep the Cloud Run service public (`--allow-unauthenticated`) until judging ends so judges can open and test the live URL directly on their phones.

---

## Project Report

### What Was Built
**Metro Memory Lane** is a lightweight, mobile-first web app that turns a daily Pune Metro commute between Civil Court and Maan (Hinjewadi) into a guided neighborhood audio tour. Riders pick English, Hindi, or Marathi, start a live GPS ride or a 20-second-per-station simulated ride, listen to 40-second stories about local history, landmarks, and nearby food stops within a 10-minute walk, and ask follow-up questions via text, voice, or photo.

### How It Was Built with Google AI Studio and Gemini
Prompts were crafted and tested in Google AI Studio using `gemini-2.5-flash` with strict grounding instructions: stay under 100 words for narrations and under 60 words for Q&A, never invent dates, names, or numbers, respond strictly in the chosen language, and politely steer off-topic questions back to Pune. The Express backend holds `GEMINI_API_KEY` securely, enforces an 8-second timeout with pre-written station fallbacks, and caches narrations in memory alongside client `sessionStorage` so underground stretches stay smooth.

### Why It Matters & Impact
Daily transit often disconnects commuters from the neighborhoods passing outside the window. Metro Memory Lane turns everyday metro rides into a gateway to local culture—spotlighting Pune's heritage sites, encouraging riders to step off and support small local food stalls and businesses within walking distance, and making the city's living history accessible in local languages (Marathi, Hindi, and English).
