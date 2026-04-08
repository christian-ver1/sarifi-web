const messages = [
  "Te amo muchísimo cabezonita ❤️",
  "te mando muchos besotes 😚",
  "besos en ese potazo 💕",
  "te extraño mucho mi amor🥺",
  "bonita bonita tuuu 💖",
  "me encanta tu risota💫",
  "tengo muchas ganas de darte muchos besotes 😍",
  "muchos monkyabrazos❤️🐒 ",
  "Siempre pienso en ti 💭",
  "Mi corazón es tuyo 💘"
];

function createTextBubble() {
  const bubble = document.createElement("div");
  bubble.className = "text-bubble";

  bubble.innerText = messages[Math.floor(Math.random() * messages.length)];

  const left = Math.random() * 80 + 10;
  const top = Math.random() * 80 + 10;

  bubble.style.left = left + "vw";
  bubble.style.top = top + "vh";

  const container = document.getElementById("bubbles-text");
  container.appendChild(bubble);

  setTimeout(() => {
    const rect = bubble.getBoundingClientRect();

    if (rect.right > window.innerWidth) {
      bubble.style.left = (window.innerWidth - rect.width - 10) + "px";
    }

    if (rect.bottom > window.innerHeight) {
      bubble.style.top = (window.innerHeight - rect.height - 10) + "px";
    }
  }, 10);

  setTimeout(() => {
    bubble.remove();
  }, 8000);
}

/* Hace que salgan burbujas cada 1 segundo */
setInterval(createTextBubble, 1000);

document.addEventListener("click", function () {
    const audio = document.getElementById("una tarde-juntos.mp3");

    audio.play()
    .then(() => console.log("✅ audio funcionando"))
    .catch(error => console.log("❌ error:", error));

}, { once: true });