ROAMEASE 360° VIRTUAL TOURS — SHARED VIEWER UPDATE

What changed:
- Replaced the placeholder-only tour cards with one reusable Google Street View viewer.
- The viewer is available from every destination card generated from places-data.json.
- Uses the destination's existing latitude and longitude; no per-destination viewer code is needed.
- Supports interactive drag-to-look, zoom, Google Street View navigation and full-screen controls.
- Checks for a nearby panorama (within 5 km) when a visitor opens a destination.
- If no panorama is found, the destination remains listed and a Google Maps fallback link is provided.
- Keeps the existing search and state filters. The availability filter reflects places checked during the current browser session.

Important:
- This uses the Google Maps JavaScript API already referenced by the project; no new npm package was added.
- Street View coverage is controlled by Google and is not available for every destination. The viewer cannot create genuine 360° imagery where none exists.
- If the viewer reports that Google Maps did not load, check the existing Maps JavaScript API key, API restrictions, billing, internet connection, and whether the Maps JavaScript API is enabled for that key.
- This package intentionally does not include .env. Copy your own existing .env into the extracted project folder. Never share your API keys or admin credentials.

Preservation:
- app1.js (Google Maps / map feature) was not edited.
- chatbot.js and the /api/chat server route were not edited.
- ai-planner.js, language-assistant.js, feedback.js, database.js and places-data.json were not edited.
- Existing destination images and image paths were not changed.

Run:
1. Extract the ZIP.
2. Copy your existing private .env file into the Roamease folder.
3. Open that folder in VS Code.
4. Run npm install if needed.
5. Run node server.js.
6. Open http://localhost:3000, choose 360° Virtual Tours, then click Open 360° view on a destination.
