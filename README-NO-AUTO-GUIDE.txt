CYIS Portal — Do not auto-open the install guide
=================================================

Change:
- Opening the CYIS URL no longer opens the large Install CYIS instruction dialog automatically.
- On supported phones, only the small "＋ Install CYIS" launcher appears.
- The installation guide opens only when the user taps that launcher.
- On computers, the install UI remains hidden.
- Existing portal iframe, Apps Script URL, logo assets and page design are preserved.

Deploy:
- If the site's index.html is in public/, copy this package's public/ contents to the repository public/.
- If the site's index.html is at repository root, use the root-level files.
- Commit and push once. This change does not require changing Code.gs.
