# Peter Ogechi Portfolio

Dependency-free static portfolio for a Nairobi-based software engineer working across web, mobile, cloud, APIs, payments, and AI integrations.

## Preview

Run `python3 -m http.server 8000`, then open `http://localhost:8000`.

The site is buildless and suitable for GitHub Pages. `index.html` contains the semantic content, `styles.css` the responsive visual system, `script.js` progressive enhancements, and `assets/` the favicon and sharing artwork.

## Interactive demos

Open Selected work and choose **Try demo** on either featured project. No build, backend, credentials, or network API is required. Demo presentation lives in `demos.css` and behaviour in `demos.js`.

- **Portfolio assistant:** predefined answers curated from the public portfolio, suggested topics, and keyword/phrase matching. Ambiguous questions offer choices; unsupported questions receive a fallback. Update the curated topic records when changing public biography or project facts. This is separate from the client Dialogflow deployment.
- **Asset workspace:** eight fictional assets and three fictional staff. Search/filter assets, assign or return equipment, and move unassigned equipment into/out of maintenance. Reset restores the sample dataset.

Both demos use memory only: closing retains the current session, resetting or refreshing clears it. JavaScript is required for interaction; descriptions and previews remain readable without it. Dialogs support Escape, focus restoration, and reduced motion. No client data or payment processing is included.

For a manual smoke test, check 360, 768, 1024, and wide desktop layouts; navigate dialogs with Tab/Shift+Tab and Escape; test unmatched and ambiguous assistant questions; and exercise all asset status changes with a status filter active.
