CYIS Logo Display Fix — deployment notes
==========================================

This patch preserves the existing CYIS Vercel portal page and updates only icon metadata/assets.

IMPORTANT — choose the deployment layout that matches your GitHub repository:
A) If your index.html is inside public/:
   Copy all files from this package's public/ folder into your repository's public/ folder.
B) If your index.html is in the repository root:
   Copy the root-level files from this package into the repository root.

Do not put icon files inside a nested public/public folder.

The package includes both layouts to prevent the common 404 caused by putting icons in a different
folder from the static site's published root.

After deployment, test these URLs in a browser:
- /apple-touch-icon.png
- /cyis-icon-192.png
- /manifest.json

They must return the CYIS logo / valid JSON, not a 404 page.

iPhone:
1. Delete the old CYIS Home Screen shortcut.
2. Open the deployed website directly in Safari.
3. Reload the website.
4. Share > Add to Home Screen.
5. Confirm the CYIS logo is shown before tapping Add.

If icon still looks old, clear Safari website data for this domain and add the shortcut again.
iOS controls icon caching; this code cannot force an existing shortcut to change its icon.
Apps Script backend URL and Code.gs are unchanged.
