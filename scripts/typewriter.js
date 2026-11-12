document.addEventListener("DOMContentLoaded", () => {
    const messageEl = document.querySelector(".smallmessage-text");
    if (!messageEl) return;

    const fullText = messageEl.textContent.replace(/\s+/g, " ").trim();
    messageEl.textContent = "";

    let index = 0;
    const typingSpeed = 35; 

    function typeCharacter() {
        if (index < fullText.length) {
            messageEl.textContent += fullText.charAt(index);
            index++;
            setTimeout(typeCharacter, typingSpeed);
        } else {
            messageEl.classList.add("typing-done");
        }
    }

    setTimeout(typeCharacter, 400);
});