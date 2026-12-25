# RACHNA React/Vite frontend

This migration workspace keeps the original site intact at the repository root.
The Home page, shared navbar, footer, search, and login demo are native React.
The remaining routes still load the original page in compatibility frames while
they are converted incrementally.

The shared wishlist and shopping bag state uses the existing
`rachna-preview-store-v1` localStorage key.

## Run locally

```bash
npm install
npm run dev
```

Vite starts the React application. Use `npm run build` to create a production
build in `dist/`.
