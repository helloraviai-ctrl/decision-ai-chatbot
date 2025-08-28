# Decision AI Chatbot (v1)

ChatGPT-style Decision Coach using **React (Vite)** + **Netlify Functions** + **OpenAI gpt-4o-mini**.

## Run locally (frontend only)
```bash
npm install
npm run dev
# open http://localhost:5173
```
> This serves the UI. To also run the serverless function locally, use Netlify Dev below.

## Run locally with Netlify Functions
```bash
# put your key in .env at project root
cp .env.example .env  # then edit it

npm run dev:netlify   # starts vite + functions
# open the printed localhost URL
```

## Deploy to Netlify
- Push to GitHub and connect repo in Netlify
- Environment variable: `OPENAI_API_KEY`
- Build command: `npm run build`
- Publish directory: `dist`

Project structure:
```
frontend/ (React UI, index.html + main.jsx + App.jsx)
netlify/functions/decision.js (OpenAI call)
vite.config.js (root=frontend, outDir=dist)
netlify.toml
```
