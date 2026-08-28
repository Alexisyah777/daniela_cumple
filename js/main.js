const phrase = "Hoy quiero recordarte lo especial que eres para mí y lo bonito que es compartir mi vida contigo.";
const $ = (selector) => document.querySelector(selector);

function addParticles() {
  const container = $("#particles");
  const symbols = ["♡", "✦", "⋆", "✿"];
  for (let i = 0; i < 20; i += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.fontSize = `${12 + Math.random() * 18}px`;
    particle.style.animationDuration = `${8 + Math.random() * 12}s`;
    particle.style.animationDelay = `${-Math.random() * 15}s`;
    container.appendChild(particle);
  }
}

function typePhrase() {
  const target = $("#typewriter");
  let index = 0;
  const write = () => {
    target.textContent = phrase.slice(0, index);
    index += 1;
    if (index <= phrase.length + 1) window.setTimeout(write, 31);
  };
  window.setTimeout(write, 350);
}

function nextBirthday() {
  const now = new Date();
  let target = new Date(now.getFullYear(), 7, 29, 0, 0, 0);
  if (now >= new Date(now.getFullYear(), 7, 30, 0, 0, 0)) target = new Date(now.getFullYear() + 1, 7, 29, 0, 0, 0);
  return target;
}

function updateCountdown() {
  const now = new Date();
  const birthdayStart = new Date(now.getFullYear(), 7, 29, 0, 0, 0);
  const birthdayEnd = new Date(now.getFullYear(), 7, 30, 0, 0, 0);
  const message = $("#countdownMessage");
  if (now >= birthdayStart && now < birthdayEnd) {
    ["days", "hours", "minutes", "seconds"].forEach((id) => $(`#${id}`).textContent = "00");
    message.textContent = "";
    return;
  }
  const distance = nextBirthday().getTime() - now.getTime();
  const values = [
    Math.floor(distance / 86400000),
    Math.floor((distance % 86400000) / 3600000),
    Math.floor((distance % 3600000) / 60000),
    Math.floor((distance % 60000) / 1000)
  ];
  ["days", "hours", "minutes", "seconds"].forEach((id, index) => $(`#${id}`).textContent = String(values[index]).padStart(2, "0"));
  message.textContent = "";
}

function launchIntroConfetti() {
  const colors = ["#9974d0", "#b99ae8", "#d5c0f3", "#f4edff", "#684b8a"];
  for (let i = 0; i < 70; i += 1) {
    const piece = document.createElement("i");
    piece.className = "purple-confetti";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * 0.8}s`;
    piece.style.animationDuration = `${2.4 + Math.random() * 1.8}s`;
    piece.style.setProperty("--drift", `${Math.random() * 220 - 110}px`);
    document.body.appendChild(piece);
    window.setTimeout(() => piece.remove(), 4700);
  }
}

function playYaySound() {
  const audio = $("#yaySound");
  if (!audio) return;
  audio.volume = 0.65;
  const playAttempt = audio.play();
  if (!playAttempt) return;
  playAttempt.catch(() => {
    const playOnFirstTap = () => {
      audio.play().catch(() => {});
      document.removeEventListener("pointerdown", playOnFirstTap);
      document.removeEventListener("keydown", playOnFirstTap);
    };
    document.addEventListener("pointerdown", playOnFirstTap, { once: true });
    document.addEventListener("keydown", playOnFirstTap, { once: true });
  });
}

const memories = [
  "assets/dani%20pequena.png",
  "assets/dani1.jpg",
  "assets/dani3.jpg",
  "assets/dani4.jpg",
  "assets/dani5.jpeg",
  "assets/dani7.jpg",
  "assets/dani8.jpg",

];
let memoryIndex = 0;
$("#changeMemory").addEventListener("click", () => {
  memoryIndex = (memoryIndex + 1) % memories.length;
  const photo = $("#mainPhoto");
  photo.animate([{ opacity: 1 }, { opacity: 0 }, { opacity: 1 }], { duration: 520, easing: "ease" });
  window.setTimeout(() => { photo.src = memories[memoryIndex]; }, 245);
  $("#toast").classList.add("show");
  window.setTimeout(() => $("#toast").classList.remove("show"), 1500);
});

const stack = $("#photoStack");
stack.addEventListener("mousemove", (event) => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rect = stack.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  stack.style.transform = `rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
});
stack.addEventListener("mouseleave", () => { stack.style.transform = ""; });

addParticles();
launchIntroConfetti();
playYaySound();
typePhrase();
updateCountdown();
window.setInterval(updateCountdown, 1000);
