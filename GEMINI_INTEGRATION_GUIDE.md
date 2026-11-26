# RoamEase Gemini integration

This version uses Google's Gemini API for both the existing AI Travel Planner and a new floating tourism chatbot. The backend calls Gemini using Node's built-in `fetch`; no extra SDK package is required.

## Setup
1. Open PowerShell in this folder.
2. Run `npm install` (this installs the project's existing dependencies).
3. Copy `.env.example` to `.env`.
4. Put your real key after `GEMINI_API_KEY=`. Do not put the key in HTML or browser JavaScript.
5. Keep `GEMINI_MODEL=gemini-3.8-flash` or change it to a model enabled for your Google AI Studio key.
6. Set `AI_DEMO_MODE=false`.
7. Run `npm start` and open `http://localhost:3000`.

## What changed
- `server.js`: Gemini REST helper; planner generation/refinement now use Gemini; `/api/travel-plan/status` reports Gemini configuration; new `/api/chat` endpoint.
- `index.html`: floating chatbot widget and script reference.
- `chatbot.js`: chat UI, message history and `/api/chat` requests.
- `styles.css`: chatbot styles.
- `.env.example`: Gemini settings.

## Test
- Open `http://localhost:3000/api/travel-plan/status`; `aiConfigured` should be `true` and `demoMode` should be `false`.
- Generate a plan for a destination that exists in `places-data.json`.
- Open the floating chat button and ask a tourism question.
- Test refinement on a generated itinerary.

The planner continues to filter destinations through RoamEase's existing verified place records and validates generated place names before returning an itinerary. AI output is still an estimate; verify current opening times, prices and accessibility directly with the destination.
