# Christmas Wonderland — React + Vite

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
christmas-wonderland-react/
├── index.html
├── package.json
├── vite.config.js
├── public/
└── src/
    ├── App.jsx       # React UI markup
    ├── main.jsx      # React entry point
    ├── scene.js      # Original Three.js scene and interactions
    └── style.css     # Original styles
```

## Customize content

Open `src/scene.js` and edit `CFG` for recipient/sender names and messages. Edit `PHOTOS` to add memories. Set each `src` to a path such as `/images/memories/01.jpg`, then put the image files in `public/images/memories/`.

Three.js r128 and its legacy example scripts are loaded from CDNs in `index.html`, so an internet connection is required. The original Three.js implementation is retained to minimize behavior changes while React owns the page structure.
