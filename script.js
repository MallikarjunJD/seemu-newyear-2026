let memoriesVisible = false;

/* ---------------- MIDNIGHT UNLOCK ---------------- */
const unlockTime = new Date("2025-12-25T19:50:00");
const lockScreen = document.getElementById("lockScreen");
const countdownEl = document.getElementById("countdown");

/* ---------------- PARTICLES ---------------- */
const particles = document.getElementById("particles");
const icons = ["🌸", "🌼", "❤️", "💮"];

if (particles) {
  for (let i = 0; i < 30; i++) {
    const span = document.createElement("span");
    span.innerText = icons[Math.floor(Math.random() * icons.length)];
    span.style.left = Math.random() * 100 + "vw";
    span.style.animationDuration = 8 + Math.random() * 8 + "s";
    span.style.fontSize = 14 + Math.random() * 20 + "px";
    particles.appendChild(span);
  }
}

/* ---------------- QUOTES & MEMORIES ---------------- */
const quotes = gsap.utils.toArray(".quote");
const memories = gsap.utils.toArray(".memory");

/* MAIN TIMELINE — PAUSED */
const tl = gsap.timeline({
  paused: true,
  defaults: { ease: "power3.out" }
});

/* QUOTES */
quotes.forEach(q => {
  tl.to(q, { opacity: 1, duration: 1.8 })
    .to(q, { opacity: 0, duration: 1.2, delay: 1 });
});

/* MEMORIES TITLE */
tl.to("#memTitle", { opacity: 1, duration: 1.5 });

/* ---------------- MEMORIES DISTRIBUTION ---------------- */
const cols = 4;
const spacingX = window.innerWidth / (cols + 1);
const spacingY = 180;

memories.forEach((img, index) => {
  const col = index % cols;
  const row = Math.floor(index / cols);

  const x = spacingX * (col + 1) - 110;
  const y = 200 + row * spacingY;

  const floatX = gsap.utils.random(-30, 30);
  const floatY = gsap.utils.random(-30, 30);
  const rotate = gsap.utils.random(-10, 10);

  gsap.set(img, {
    x,
    y,
    rotation: rotate,
    scale: 0.9
  });

  tl.to(img, {
    opacity: 1,
    duration: 1.6
  }, "-=1");

  gsap.to(img, {
    x: x + floatX,
    y: y + floatY,
    rotation: rotate + gsap.utils.random(-5, 5),
    duration: gsap.utils.random(6, 10),
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
});

/* MARK MEMORIES READY */
tl.call(() => {
  memoriesVisible = true;
});

/* ---------------- FINAL CLICK ---------------- */
document.body.addEventListener("click", () => {

  if (!memoriesVisible) return;

  memoriesVisible = false;

  gsap.to(memories, {
    opacity: 0,
    scale: 0.5,
    stagger: 0.1,
    duration: 1.2,
    ease: "power2.in"
  });

  gsap.to("#memTitle", { opacity: 0, duration: 1 });

  gsap.to("#finalTitle", {
    opacity: 1,
    scale: 1.1,
    duration: 2,
    delay: 1.2
  });

  gsap.to("#finalText", {
    opacity: 1,
    duration: 2,
    delay: 2
  });

}, { once: true });

/* ---------------- COUNTDOWN LOGIC ---------------- */
function updateCountdown() {
  const now = new Date();
  const diff = unlockTime - now;

  if (diff <= 0) {
    if (lockScreen) lockScreen.style.display = "none";
    tl.play(); // 🔥 START EXPERIENCE
    return;
  }

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  if (countdownEl) {
    countdownEl.innerText = `${hours}h ${minutes}m ${seconds}s`;
  }
}

setInterval(updateCountdown, 1000);
updateCountdown();
