# DARRSSY AI — Backend Server

Secure Node.js server powered by the official `@google/genai` JavaScript SDK (`gemini-4-hydrogen` via the Interactions API with SSE streaming). It serves both the DARRSSY static website and the `/api/darrssy-ai/*` endpoints while keeping `GEMINI_API_KEY` strictly on the server.

## Setup

1. Install Node.js (>= 18.18.0).
2. Install dependencies:
   ```bash
   cd server
   npm install
   ```
3. Configure your API key:
   ```bash
   cp .env.example .env
   ```
   Edit `server/.env` and set `GEMINI_API_KEY=your_actual_key`.
4. Start the server:
   ```bash
   npm start
   ```
5. Open `http://localhost:3000` in your browser.

## Deploy on Render (for GitHub Pages `darrssy.com`)

1. Push your repository to GitHub (`.gitignore` excludes `server/.env` and `server/node_modules/`).
2. In the Render dashboard, create a **New Web Service** connected to your GitHub repo:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Health Check Path**: `/api/darrssy-ai/health`
3. Add these **Environment Variables** in Render:
   - `GEMINI_API_KEY` = your Google AI Studio API key
   - `GEMINI_MODEL` = `gemini-4-hydrogen`
   - `ALLOWED_ORIGINS` = `https://darrssy.com,https://www.darrssy.com`
4. Deploy and copy your Render URL (for example `https://darrssy-ai.onrender.com`).
5. In `ai-assistant/darrssy-ai.js`, set `RENDER_API_ENDPOINT` to `https://<your-service>.onrender.com/api/darrssy-ai/chat` and push to GitHub.
