# Node.js Hosting Setup Guide

This application is now configured to run on Node.js hosting.

## Local Testing

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the application:**
   ```bash
   npm run build
   ```

3. **Run the server:**
   ```bash
   npm start
   ```

   The server will start on `http://localhost:3000` (or the PORT specified in your environment variables).

## Quick Start (Build + Run)
```bash
npm run build:start
```

## Deployment Instructions

### Environment Variables
- `PORT` - Server port (default: 3000)

### To deploy to Node.js hosting (Heroku, Railway, Render, etc.):

1. **Ensure `server.js` and `package.json` are in your repository root**
2. **Build process:** The hosting platform will run `npm run build` during deployment
3. **Start process:** Configure your platform to run `npm start`

### Example deployment configurations:

**Heroku Procfile:**
```
web: npm start
```

**Railway (railway.json):**
```json
{
  "build": {
    "builder": "nixpacks"
  }
}
```

**Render (render.yaml):**
```yaml
services:
  - type: web
    name: curatedclone
    plan: free
    buildCommand: npm run build
    startCommand: npm start
```

### Important Notes:
- The server serves the static files from the `dist/` directory
- Client-side routing is handled automatically (all routes serve `index.html`)
- Make sure `.gitignore` includes `dist/` and `node_modules/`
- The application runs on port 3000 by default (configurable via `PORT` env var)

## Development

For local development, use:
```bash
npm run dev
```

This runs the Vite development server with hot reload on `http://localhost:8080`.
