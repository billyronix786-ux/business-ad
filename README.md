# Business Ad Site

A minimal landing page template for local businesses.

## Files
- `index.html` — landing page
- `assets/css/styles.css` — styles
- `assets/js/main.js` — small interactions

## Usage
Open `index.html` in a browser to view the site.

You can replace images in `assets/img` or update the hero background in the CSS.

## Backend (optional)

This project includes a minimal Node/Express backend that serves the static frontend and exposes a `POST /api/contact` endpoint which stores submissions to `data/submissions.json`.

To run the backend:

1. Ensure you have Node.js (16+) installed.
2. In the project root run:

```bash
npm install
npm run dev   # or `npm start` for production
```

The server listens on `http://localhost:3000` by default. The contact form on the page will POST to `/api/contact`.

Submissions are saved in `data/submissions.json`.
