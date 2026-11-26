ROAMEASE VIRTUAL TOURS — STAGE 1

What was added:
- A dedicated 360° Virtual Tours page in the page navigation.
- A homepage shortcut card.
- Search by destination, city or state, plus state and availability filters.
- Catalogue entries are generated from the existing places-data.json (no changes to that file).
- Every entry starts as “360° coming soon”; no ordinary photograph is falsely presented as a panorama.
- A rights-tracking manifest for future panorama assets.

How to test:
1. Extract the project ZIP.
2. Open the Roamease folder in VS Code.
3. Run npm install if dependencies are not installed.
4. Run node server.js.
5. Open http://localhost:3000 and select “360° Virtual Tours”.
6. Test search and state filters.

Adding a panorama later:
- Use a genuine equirectangular 2:1 panorama or a supported cube-face set.
- Process it with the Marzipano Tool, then add its scene data and local asset path to the tour manifest / viewer integration.
- Record creator, original source URL, exact licence, required attribution and date checked.
- Only mark it available once the file is actually included and tested.

Not yet included in Stage 1:
- Marzipano panorama viewer, because there are no licensed panorama files yet.
- Gemini AI Heritage Guide endpoint and voice narration (Stage 2/3).

Existing map, chatbot, AI planner, server routes, and places-data.json were not edited.
