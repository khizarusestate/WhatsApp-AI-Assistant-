# WhatsApp AI Assistant

A private, Gemini-powered chat prototype built with Node.js and Express. It is the first step toward an assistant workflow; it does **not** connect to personal WhatsApp chats.

## Current features

- Gemini API integration using Google's current `@google/genai` SDK.
- Simple responsive chat UI.
- Short in-memory conversation context per browser session.
- Roman Urdu-friendly assistant instructions.
- Explicit AI disclosure in the UI and assistant behavior.
- API key stays server-side in `.env`.

## Requirements

- Node.js 20+
- A Gemini API key from https://aistudio.google.com/apikey

## Run locally

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env`
3. Add your key to `GEMINI_API_KEY` in `.env`
4. Start: `npm run dev`
5. Open http://localhost:3000

## Important WhatsApp limitation

The official WhatsApp Business Platform is designed for business messaging and requires a business setup, phone-number onboarding, webhooks, and compliance with Meta's messaging rules. It is not a supported way to attach a bot to two selected chats in an ordinary personal WhatsApp account. Avoid unofficial WhatsApp Web automation that may put your account at risk.

## Privacy and free-tier note

Gemini's free tier has model and rate limits. Google states that content on the free tier may be used to improve its products. Do not send sensitive or private conversations through this prototype. See https://ai.google.dev/gemini-api/docs/pricing.

Chat history is held in server memory only and is lost when the server restarts. This starter is for testing, not production deployment.
