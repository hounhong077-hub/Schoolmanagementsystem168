CYIS Vercel Portal — iPhone Chrome handoff + Android PWA
=======================================================

Deploy all files in public/ to the matching public/ folder in the GitHub repository.

iPhone:
- Detects Chrome on iPhone (CriOS).
- Shows a specific instruction to copy the CYIS URL, open Safari, and paste it.
- In Safari, user taps Share > Add to Home Screen > Add.
- iOS does not allow a webpage to force-open Safari or programmatically open/click the native Add sheet.
- If the page is already open in Safari, it shows the regular Safari installation instructions.

Android:
- Uses the native beforeinstallprompt when available.
- Otherwise shows Chrome menu instructions.

Desktop:
- Install UI remains hidden.

The Apps Script iframe/backend URL, Code.gs, portal design, splash behavior and CYIS branding are retained.
The service worker must not cache Apps Script pages or school data.
