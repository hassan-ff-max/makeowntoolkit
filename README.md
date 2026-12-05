# HASSAN X TOOLKIT MAKER

A modular, browser-based toolkit website builder. The source is split into HTML, CSS and JavaScript modules, including a dedicated 3D interaction module folder.

## Run it

1. Extract the project folder.
2. Open `index.html` in a modern browser. If your browser blocks JavaScript modules from `file://`, run a local static server (for example VS Code Live Server).
3. Add toolkit details, categories, projects, images and choose a theme.
4. Your draft and saved toolkit library are stored in this browser's localStorage.
5. Press **Export Toolkit ZIP** to download a generated static toolkit.

## Notes
- ZIP export uses JSZip from a CDN, so export requires an internet connection.
- Image files are stored as browser data URLs in localStorage; very large image collections may exceed browser storage limits. Use optimized images.
- The export creates a portable static project showcase. It does not upload or host the exported site.
- Gallery image selection uses the device file picker / gallery.
