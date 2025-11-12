# Image Compressor (React + Vite)

In-browser image compression and resizing built with React. Drag-and-drop images, adjust quality and max dimensions, and download compressed results. Runs fully in the browser; no server upload.

## Scripts

- npm install – install dependencies
- npm run dev – start dev server (default http://localhost:5173)
- npm run build – build production bundle
- npm run preview – preview production build (default http://localhost:5174)

## Features

- Drag-and-drop or browse to select multiple images
- Adjustable quality (10% to 100%)
- Optional max width/height with aspect ratio preserved
- Output format: Auto, JPEG, PNG, WebP
- Per-image download and Download All
- Shows original size, compressed size, and savings

## Notes

- Compression is powered by the Canvas API (toBlob) and happens entirely in-browser.
- For very large images, initial rendering/processing may take a moment.
- If you need to export many files at once as a single archive, consider adding a zip step (e.g., JSZip).

## File Structure

```
.
├─ index.html
├─ package.json
├─ src/
│  ├─ App.jsx
│  ├─ main.jsx
│  ├─ styles.css
│  ├─ components/
│  │  ├─ Controls.jsx
│  │  ├─ DropZone.jsx
│  │  └─ ResultItem.jsx
│  └─ utils/
│     └─ compressImage.js
└─ README.md
```

## License

MIT
