ROAMEASE AI LOCAL LANGUAGE ASSISTANT

Added as a separate feature. Existing Map, Gemini chatbot (/api/chat), AI Planner and database routes are not intentionally changed.

Files added:
- language-assistant.js: browser UI, phrasebook, voice input/output

Files updated:
- index.html: navigation button, homepage card, translator page, script include, page navigation allowlist/title
- styles.css: isolated translator styles
- server.js: separate POST /api/translate endpoint using the existing Gemini helper

Setup:
1. Keep your existing .env file in this Roamease folder. Do not share it.
2. Ensure GEMINI_API_KEY is configured and AI_DEMO_MODE=false.
3. Run npm install (no new npm dependency is required).
4. Run node server.js.
5. Open http://localhost:3000 and choose Language Assistant.

Voice input depends on browser SpeechRecognition support and microphone permission. Voice output depends on installed browser/device voices. HTTPS or localhost is normally required for microphone access. Translation requires the configured Gemini API and internet access.
