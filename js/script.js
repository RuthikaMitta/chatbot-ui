function sendMessage() {
    let input = document.getElementById("userInput");
    let chatBody = document.getElementById("chatBody");

    if (input.value.trim() === "") return;

    // User message
    let userMsg = `<div class="message user">${input.value}</div>`;
    chatBody.innerHTML += userMsg;

    // Bot fake reply
    let botMsg = `<div class="message bot">Hello! I am a simple bot 🤖</div>`;
    setTimeout(() => {
        chatBody.innerHTML += botMsg;
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 600);

    input.value = "";
}
