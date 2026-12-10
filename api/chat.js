import { generateReply } from "../src/gemini.js";

const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_ITEMS = 12;

function providerError(error) {
  const status = Number(error?.status || error?.code) || 0;
  const rawMessage = String(error?.message || "Unknown Gemini API error")
    .replace(/AIza[\w-]{20,}/g, "[REDACTED_API_KEY]")
    .slice(0, 240);

  if (status === 400) return { status, message: "Gemini rejected the request. Check the model name and API request." };
  if (status === 401 || status === 403) return { status, message: "Gemini rejected the API key or the key does not have permission. Check that it belongs to a project with the Gemini API enabled." };
  if (status === 404) return { status, message: "The configured Gemini model was not found or is unavailable for this API." };
  if (status === 429) return { status, message: "Gemini free-tier quota or rate limit has been reached. Check AI Studio quota and try again later." };
  return { status: status || 500, message: rawMessage };
}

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
    if (error.message === "Invalid chat history item.") {
      return res.status(400).json({ error: error.message });
    }

    const diagnostic = providerError(error);
    console.error("Gemini API failure:", { status: diagnostic.status, message: diagnostic.message });
    return res.status(500).json({
      error: `Gemini API error (${diagnostic.status}): ${diagnostic.message}`
    });
  }
}
