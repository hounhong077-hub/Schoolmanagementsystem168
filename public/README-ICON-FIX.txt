CYIS — final iPhone Home Screen icon fix
========================================

This package replaces every app icon asset with the exact circular CYIS logo image
uploaded by the school in the latest chat.

Deploy:
1. Replace the CONTENTS of this package's public/ folder in your GitHub repository's public/ folder.
2. Commit and push; wait for Vercel deployment to complete.
3. On iPhone, remove the old CYIS Home Screen shortcut (if present).
4. Open the deployed Vercel URL directly in Safari (not Telegram's in-app browser).
5. Reload the page, then Share > Add to Home Screen.
6. Confirm the CYIS logo and app title before tapping Add.

Files:
- apple-touch-icon.png (180x180) — primary iOS icon
- apple-touch-icon-167.png / apple-touch-icon-152.png — additional iOS sizes
- cyis-icon-192.png / cyis-icon-512.png — PWA icons
- manifest.json — app name and PWA icon declarations
- index.html — explicit iOS icon metadata, no duplicate icon links
- sw.js — cache version bumped to v4

Important:
- iOS can cache old Home Screen icons. Delete the old shortcut and add it again after deployment.
- Telegram's in-app browser may not use the same icon selection behavior as Safari. Use Safari directly
  to create the Home Screen shortcut.
- No website can force iOS to create the shortcut or choose the icon; iOS decides after reading
  the declared Apple Touch Icon. This package declares the icon explicitly.
- Apps Script URL and Code.gs are unchanged.
