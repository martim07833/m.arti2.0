document.addEventListener("DOMContentLoaded", () => {
    const messageEl = document.querySelector(".smallmessage-text");
    if (!messageEl) return;

    const lineBreak = "\u0000";
    const fullText = Array.from(messageEl.childNodes)
        .map((node) => node.nodeName === "BR" ? lineBreak : node.textContent)
        .join("")
        .replace(/\s+/g, " ")
        .replace(/ *\u0000 */g, "\n")
        .trim();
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