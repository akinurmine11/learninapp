# LexiLab

Mobile-friendly Finnish/English professional vocabulary trainer. Includes 105 Business English terms and 106 Dental English terms, five practice modes and a spaced-review system.

## Deploy

The website is static. Publish these app assets at the root of the `main` branch on GitHub Pages; no dependency installation or server is required. The web app manifest and service worker use relative paths, suitable for a GitHub Pages project subdirectory.

On iPhone, open the live page in Safari, use Share, and choose Add to Home Screen. After the first successful load, the service worker caches the app shell for offline practice.

## Privacy

Profile names, custom vocabulary and learning history are stored in the user's browser, not in this repository or a server database. Export or import a backup from the statistics view. The public source contains only the generic starter vocabulary and application code. Do not commit any exported personal backups.
