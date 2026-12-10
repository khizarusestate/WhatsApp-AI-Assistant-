# WhatsApp AI Assistant

A Gemini-powered chat prototype that can be deployed to Vercel. **It does not connect to personal WhatsApp chats.**

## Current features

- Gemini API integration using Google's `@google/genai` SDK.
- Responsive browser chat UI.
- Short conversation context kept in the browser tab and sent with each request (compatible with stateless Vercel Functions).
- Roman Urdu-friendly assistant instructions and explicit AI disclosure.
- API key stays server-side in an environment variable.

## Deploy to Vercel (Hobby plan)

1. Open https://vercel.com/new and import `khizarusestate/WhatsApp-AI-Assistant-` from GitHub.
2. Keep the detected project settings; no build command or output directory is required for this static frontend + Node.js API setup.
3. In Vercel, open **Settings → Environment Variables**.
4. Add `GEMINI_API_KEY` and paste your Gemini key as its value. Select Production, Preview, and Development.
5. Optionally add `GEMINI_MODEL` = `gemini-2.5-flash` (this is already the default).
6. Deploy, open the generated URL, and send a test message.

**Never put the API key in GitHub or send it in this chat.** The API health check is available at `/api/chat` (GET).

## Run locally

- Node.js 20+
- Run `npm install`
- Copy `.env.example` to `.env` and add your `GEMINI_API_KEY`
- Run `npm run dev`
- Open http://localhost:3000

## WhatsApp limitation

The official WhatsApp Business Platform requires business onboarding, a phone number, webhooks, and compliance with Meta's messaging rules. It is not a supported way to attach an AI bot to two selected chats in an ordinary personal WhatsApp account. Avoid unofficial WhatsApp Web automation; it can put the account at risk.

This deployment is a **web chat demo**, not automatic replies inside WhatsApp. We must choose a supported WhatsApp Business setup or another safe workflow before claiming WhatsApp integration.

## Privacy and free-tier note

Gemini API free-tier availability, quotas, and data-use terms depend on the model and Google's current policy. Do not send sensitive or private conversations through this prototype. Review https://ai.google.dev/gemini-api/docs/pricing before use.

Conversation context exists only in the current browser tab; refreshing or closing it clears the context. Vercel Hobby is free within its plan limits and intended for personal, non-commercial use.
