# RoamEase AI Travel Planner

The RoamEase website now includes an AI travel planner integrated into the existing tourism site.

## AI features

The planner collects:
- Starting location
- Destination
- Trip duration
- Total budget
- Number of travelers
- Travel type
- Travel date
- Transport preference
- Accommodation preference
- Interests
- Accessibility and walking-distance requirements

The AI produces:
- Day-by-day itinerary
- Verified places to visit
- Suggested visiting times
- Travel order
- Estimated budget
- Food suggestions
- Accommodation suggestions (type/area/style; not live availability)
- Accessibility information
- Walking-distance considerations
- Google Maps route integration
- Important travel tips

The AI is constrained to the tourism destinations stored in `places-data.json`, which contains 225 destinations extracted from the site's existing `script1.js` data.

## Enable the real AI

Copy `.env.example` to `.env` and set:

```env
OPENAI_API_KEY=your_real_api_key
OPENAI_MODEL=gpt-5.6-luna
AI_DEMO_MODE=false
PORT=3000
```

Then run:

```bash
npm install
npm start
```

Open:

```text
http://localhost:3000
```

Never put the OpenAI API key in browser-side JavaScript.

## Demo mode

For UI testing without an AI key:

```env
AI_DEMO_MODE=true
```

This generates a demo itinerary from the verified tourism database. AI refinement requires real AI mode.

## Main files

- `index.html` — AI planner UI
- `ai-planner.js` — planner frontend, rendering, save/print/refinement
- `server.js` — AI backend, validation and verified-place filtering
- `places-data.json` — 225 verified tourism destinations
- `script1.js` — existing map plus AI route integration
- `styles.css` — AI planner styling
- `.env.example` — configuration template
