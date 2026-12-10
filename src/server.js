import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { generateReply } from "./gemini.js";

const app = express();
const port = Number(process.env.PORT || 3000);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "../public")));

const sessions = new Map();
const MAX_MESSAGE_LENGTH = 2000;

app.post("/api/chat", async (req, res) => {
  try {
    const { sessionId, message } = req.body ?? {};

    if (typeof sessionId !== "string" || sessionId.length < 8 || sessionId.length > 80) {
      return res.status(400).json({ error: "Invalid chat session." });
    }
    if (typeof message !== "string" || !message.trim() || message.length > MAX_MESSAGE_LENGTH) {
      return res.status(400).json({ error: "Message must be between 1 and 2000 characters." });
    }

    const history = sessions.get(sessionId) || [];
    const reply = await generateReply(history, message.trim());
    const updated = [
      ...history,
      { role: "user", text: message.trim() },
      { role: "assistant", text: reply }
    ].slice(-24);
    sessions.set(sessionId, updated);

    res.json({ reply });
  } catch (error) {
    console.error("Chat error:", error.message);
    res.status(500).json({ error: "AI reply failed. Check the server configuration and API quota." });
  }
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.listen(port, () => {
  console.log(`WhatsApp AI Assistant prototype running at http://localhost:${port}`);
});
