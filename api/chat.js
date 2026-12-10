import { generateReply } from "../src/gemini.js";

const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_ITEMS = 12;

export default async function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json({ ok: true, service: "WhatsApp AI Assistant API" });
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  try {
    const { message, history = [] } = req.body ?? {};
    if (typeof message !== "string" || !message.trim() || message.length > MAX_MESSAGE_LENGTH) {
      return res.status(400).json({ error: "Message must be between 1 and 2000 characters." });
    }
    if (!Array.isArray(history) || history.length > MAX_HISTORY_ITEMS) {
      return res.status(400).json({ error: "Invalid chat history." });
    }

    const safeHistory = history.map((item) => {
      if (!item || !["user", "assistant"].includes(item.role) ||
          typeof item.text !== "string" || !item.text.trim() ||
          item.text.length > MAX_MESSAGE_LENGTH) {
        throw new Error("Invalid chat history item.");
      }
      return { role: item.role, text: item.text.trim() };
    });

    const reply = await generateReply(safeHistory, message.trim());
    return res.status(200).json({ reply });
  } catch (error) {
    console.error("Chat API error:", error.message);
    const invalidHistory = error.message === "Invalid chat history item.";
    return res.status(invalidHistory ? 400 : 500).json({
      error: invalidHistory ? error.message : "AI reply failed. Check GEMINI_API_KEY and your Gemini API quota."
    });
  }
}
