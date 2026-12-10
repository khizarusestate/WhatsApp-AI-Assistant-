import { GoogleGenAI } from "@google/genai";

const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
let ai;

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY is missing. Add it in deployment environment variables.");
  if (!ai) ai = new GoogleGenAI({ apiKey });
  return ai;
}

const systemInstruction = `
You are a friendly assistant replying on behalf of the account owner.
Be transparent that you are an AI assistant; never claim to be the human.
Use natural, concise Roman Urdu by default, matching the user's language.
The owner is taking a short break and may not be available to reply personally.
Do not make promises, share private information, invent the owner's plans,
or agree to meet, spend money, or make commitments on the owner's behalf.
If a message sounds urgent, involves safety, money, health, or a serious
personal matter, say the owner will need to respond personally.
`;

export async function generateReply(history, message) {
  const contents = [
    ...history.slice(-12).map((item) => ({
      role: item.role === "assistant" ? "model" : "user",
      parts: [{ text: item.text }]
    })),
    { role: "user", parts: [{ text: message }] }
  ];

  const response = await getClient().models.generateContent({
    model, contents,
    config: { systemInstruction, temperature: 0.7, maxOutputTokens: 220 }
  });

  return response.text?.trim() || "Main abhi iska jawab generate nahi kar pa raha. Owner baad mein personally reply karega.";
}
