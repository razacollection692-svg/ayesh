# The Mystery Gift — Ayesha Malik

A ten-chapter, media-free birthday experience built with HTML, CSS, and vanilla JavaScript. All illustrations are generated in CSS; there are no personal photos, stock images, video dependencies, frameworks, backends, or build steps.

## Open locally
Extract the project folder and open `index.html` in a modern browser. For the most reliable audio behavior, run a simple static server (for example, VS Code Live Server). No compilation is required.

## Project structure
- `index.html` through `final.html`: the ten independent chapters
- `css/`: shared design system plus one stylesheet per page
- `js/`: shared effects, navigation, music, and per-page interactions
- `assets/music/`: supplied audio tracks
- `README.md`: these instructions

## Music
The supplied MPEG files are included in `assets/music/` with their original filenames. The player cycles through them. The first GET STARTED click attempts playback and the next page retries it. Browsers may still block playback after a full-page navigation; use the player’s play button if the browser blocks it. Manual pause is respected. Remove the audio files or leave the music folder empty to use the site without music.

## Customize
Edit the text directly in the relevant HTML file. Change colors and typography in `css/global.css`. Replace or add audio files in `assets/music/`; supported browser formats include MP3, MPEG, OGG, WAV, and M4A. Update the file list automatically by editing the `files` array near the top of `js/music.js` if you add tracks.

## GitHub Pages
1. Create a GitHub repository and upload the contents of this folder (not the ZIP itself).
2. Ensure `index.html` is at the repository root.
3. In repository Settings → Pages, choose deployment from the `main` branch and `/ (root)`.
4. Save and wait for the published URL.

All internal links and asset references are relative, so the project is suitable for GitHub Pages.

## Notes and troubleshooting
- Google Fonts is an optional external typography enhancement; system serif/sans-serif fallbacks are included.
- Audio autoplay is browser-controlled and cannot be guaranteed. The player offers manual playback.
- If audio does not load from a local `file://` URL, serve the folder over HTTP with a static local server.
- Reduced-motion preferences are respected for shared animations.
