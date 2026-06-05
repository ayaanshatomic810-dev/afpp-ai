const messagesDiv =
    document.getElementById("messages");

const promptInput =
    document.getElementById("prompt");

const sendBtn =
    document.getElementById("send");

const conversation = [];

function addMessage(text, cls) {

    const div =
        document.createElement("div");

    div.className =
        `message ${cls}`;

    div.textContent = text;

    messagesDiv.appendChild(div);

    messagesDiv.scrollTop =
        messagesDiv.scrollHeight;
}

async function sendMessage() {

    const text =
        promptInput.value.trim();

    if (!text) return;

    addMessage(text, "user");

    conversation.push({
        role: "user",
        content: text
    });

    promptInput.value = "";

    try {

        const response =
            await fetch("/chat", {
                method: "POST",
                headers: {
                    "Content-Type":
                        "application/json"
                },
                body: JSON.stringify({
                    messages: conversation
                })
            });

        const data =
            await response.json();

        addMessage(
            data.reply,
            "ai"
        );

        conversation.push({
            role: "assistant",
            content: data.reply
        });

    } catch {

        addMessage(
            "Error contacting AI.",
            "ai"
        );

    }
}

sendBtn.addEventListener(
    "click",
    sendMessage
);

promptInput.addEventListener(
    "keydown",
    e => {
        if (e.key === "Enter")
            sendMessage();
    }
);