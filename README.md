# 911 Esports - Fahoodi Global AI Assistant

## Overview
This project features Fahoodi, the world's most intelligent AI assistant for 911 Esports, powered by Groq and Google Generative AI.

## Features
- Intelligent conversational AI with expertise in esports
- Admin access codes for management pages
- Serverless API for global deployment
- Real-time chat via Socket.io (local) or API (global)

## Deployment

### Local Development
1. Install dependencies: `npm install`
2. Run server: `npm start`
3. Open `index.html` in browser

### Global Deployment (Serverless)
1. Deploy to Vercel: `vercel --prod`
2. The API endpoint `/api/fahoodi` will be available globally
3. Update client-side code to use the API when Socket.io is unavailable

## API Usage
POST to `/api/fahoodi` with JSON body:
```json
{
  "message": "Hello Fahoodi"
}
```

Response:
```json
{
  "type": "response",
  "message": "Fahoodi's reply"
}
```

For admin codes, response includes redirect info.

## Environment Variables
- `GROQ_API_KEY`: Your Groq API key
- `GEMINI_API_KEY`: Your Google Generative AI key

## Admin Codes
- 911-506018 / 911-506108: CEO Access
- 911-999000: Marketing
- 911-203500: Strategy