
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const newChat = document.getElementById("newChat");

const API_URL =
  "https://biya-intelligence-backend.biyabirundha12.workers.dev";

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = "message " + type;
  message.textContent = text;
  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
}

async function sendMessage() {
  const text = input.value.trim();

  if (!text || sendBtn.disabled) return;

  welcome.style.display = "none";
  addMessage(text, "user");

  input.value = "";
  sendBtn.disabled = true;

  const loading = document.createElement("div");
  loading.className = "message assistant";
  loading.textContent = "Biya is thinking...";
  messages.appendChild(loading);

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        question: text
      })
    });

    const data = await response.json();

    loading.remove();

    if (!response.ok) {
      throw new Error(data.error || "AI connection failed.");
    }

    addMessage(data.answer, "assistant");

  } catch (error) {
    loading.remove();

    addMessage(
      "Sorry! Biya could not connect. Please try again.",
      "assistant"
    );

    console.error("Biya error:", error);

  } finally {
    sendBtn.disabled = false;
    input.focus();
  }
}

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keydown", function(event) {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
});

newChat.addEventListener("click", function() {
  messages.innerHTML = "";
  input.value = "";
  welcome.style.display = "block";
});
