const button = document.getElementById("sendBtn");
const input = document.getElementById("messageInput");
const messagesDiv = document.getElementById("messages");

button.onclick = async () => {
  const message = input.value.trim();
  if (!message) return;

  // Clear input while sending
  input.value = "";
  const p = document.createElement("p");
  p.textContent = "Sending...";
  messagesDiv.appendChild(p);

  try {
    // Send to backend (relative URL, works on Render)
    const response = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: message }),
    });

    const data = await response.json();

    // Update message with server response
    p.textContent = data.received;

  } catch (err) {
    p.textContent = "Error sending message!";
    console.error(err);
  }
};

