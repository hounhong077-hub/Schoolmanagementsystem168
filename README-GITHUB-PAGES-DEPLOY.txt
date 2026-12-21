CYIS GitHub Pages Logo Fix — ZIP instructions
================================================

This package fixes the iPhone Home Screen icon path for a GitHub Pages project URL such as:
https://hounhong077-hub.github.io/Attendance/

IMPORTANT:
- The root-level files in this ZIP are for a repository where GitHub Pages publishes the repository root.
- Copy ALL root-level website files into the repository's published folder (same folder as index.html).
- Do not put these files in a nested public/public folder.
- If your GitHub Pages source is configured as /docs, copy the root-level files into docs/ instead.
- The public/ folder is an alternate copy for Vercel projects; do not copy public/ into public/.

Files to keep together:
index.html, manifest.json, sw.js, apple-touch-icon*.png, cyis-icon-*.png, cyis-logo.png

GitHub Pages-safe relative URLs are used (./...), so the icon works under the /Attendance/ project path.
After committing, wait for GitHub Pages to publish.

TEST:
1. Open https://hounhong077-hub.github.io/Attendance/apple-touch-icon.png
   It must show the official CYIS logo, not a 404.
2. Open https://hounhong077-hub.github.io/Attendance/manifest.json
   Confirm it returns JSON and uses ./cyis-icon-192.png and ./cyis-icon-512.png.
3. On iPhone, delete the old CYIS shortcut.
4. Open the website in Safari, refresh, Share > Add to Home Screen.
5. Confirm the CYIS logo appears in the preview, then tap Add.

If your actual repository path is not /Attendance/, replace that URL path with the exact project folder name.
iOS caches existing Home Screen icons. The old shortcut must be removed and added again.
