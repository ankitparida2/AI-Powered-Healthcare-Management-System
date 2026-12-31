
// Create floating chatbot
document.body.insertAdjacentHTML("beforeend", `
    <button class="chatbot-toggle" id="chatbotToggle" aria-label="Open chatbot">
        💬
    </button>

    <div class="chatbot-popup" id="chatbotPopup">

        <div class="chatbot-header">
            <h5>🤖 Healthcare+ Assistant</h5>
            <button class="chatbot-close" id="chatbotClose" aria-label="Close chatbot">
                &times;
            </button>
        </div>

        <div class="chatbot-messages" id="chatbotMessages">
            <div class="chat-message bot-message">
                Hello! 👋 Welcome to Healthcare+.
                How can I help you today?
            </div>
        </div>

        <div class="chatbot-input-area">
            <input
                type="text"
                id="chatbotInput"
                placeholder="Type your message..."
            >

            <button class="chatbot-send" id="chatbotSend" aria-label="Send message">
                ➤
            </button>
        </div>

    </div>
`);

// Get elements
const chatbotToggle = document.getElementById("chatbotToggle");
const chatbotPopup = document.getElementById("chatbotPopup");
const chatbotClose = document.getElementById("chatbotClose");
const chatbotInput = document.getElementById("chatbotInput");
// Open chatbot
chatbotToggle.addEventListener("click", () => {
    chatbotPopup.classList.add("active");
    chatbotInput.focus();
});

// Close chatbot
chatbotClose.addEventListener("click", () => {
    chatbotPopup.classList.remove("active");
});

const chatbotSend = document.getElementById("chatbotSend");
const chatbotMessages = document.getElementById("chatbotMessages");

// Display a message in the chat
function addMessage(message, className) {
    const messageDiv = document.createElement("div");
    messageDiv.className = `chat-message ${className}`;
    messageDiv.textContent = message;

    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    return messageDiv;
}

// Send message to Gemini
async function sendMessage() {
    const message = chatbotInput.value.trim();

    if (!message) return;

    addMessage(message, "user-message");
    chatbotInput.value = "";

    const loadingMessage = addMessage("Thinking...", "bot-message");

    chatbotSend.disabled = true;

    try {
       const response = await fetch("https://healthcare-management-0y22.onrender.com/ai/chat/",  {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        loadingMessage.textContent = data.reply;

    } catch (error) {
        loadingMessage.textContent = "Sorry, something went wrong. " + error.message;
    } finally {
        chatbotSend.disabled = false;
    }
}

// Send button click
chatbotSend.addEventListener("click", sendMessage);

// Send message using Enter key
chatbotInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});
