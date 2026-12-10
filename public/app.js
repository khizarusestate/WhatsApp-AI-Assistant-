const form = document.querySelector("#chat-form");
const input = document.querySelector("#message-input");
const messages = document.querySelector("#messages");
const sendButton = document.querySelector("#send-button");

// Vercel Functions are stateless, so this tab keeps and sends short chat context.
const history = [];

function addBubble(text, role) {
  const bubble = document.createElement("article");
  bubble.className = `bubble ${role}`;
  bubble.textContent = text;
  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
  return bubble;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = input.value.trim();
  if (!message) return;

  addBubble(message, "user");
  input.value = "";
  input.disabled = true;
  sendButton.disabled = true;
  const pending = addBubble("Soch raha hoon…", "assistant");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ history: history.slice(-12), message })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Request failed");

    pending.textContent = data.reply;
    history.push({ role: "user", text: message }, { role: "assistant", text: data.reply });
    if (history.length > 12) history.splice(0, history.length - 12);
  } catch (error) {
    pending.textContent = error.message || "Connection error. Please try again.";
  } finally {
    input.disabled = false;
    sendButton.disabled = false;
    input.focus();
    messages.scrollTop = messages.scrollHeight;
  }
});
