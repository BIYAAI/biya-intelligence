
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const newChat = document.getElementById("newChat");

function addMessage(text, type) {
    const message = document.createElement("div");

    message.className = "message " + type;
    message.textContent = text;

    messages.appendChild(message);
}

function sendMessage() {
    const text = input.value.trim();

    if (!text) return;

    welcome.style.display = "none";

    addMessage(text, "user");

    input.value = "";

    addMessage(
        "Welcome to Biya Intelligence! Your chat interface is working. AI connection will be added in the next phase.",
        "assistant"
    );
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

