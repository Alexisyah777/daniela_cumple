const timeline = document.querySelector("#storyTimeline");
const timeValue = document.querySelector("#timeTogetherValue");
const timeUnit = document.querySelector("#timeTogetherUnit");
const timeDetail = document.querySelector("#timeTogetherDetail");
const timeOptions = document.querySelectorAll(".time-option");

function getStartDate() {
  const start = new Date(`${RELATIONSHIP_START_DATE}T00:00:00`);
  return Number.isNaN(start.getTime()) ? new Date("2014-08-01T00:00:00") : start;
}

function differenceInCalendarMonths(start, end) {
  let months = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth();
  if (end.getDate() < start.getDate()) months -= 1;
  return Math.max(0, months);
}

function updateTimeTogether(mode = "years") {
  const start = getStartDate();
  const now = new Date();
  const days = Math.max(0, Math.floor((now - start) / 86400000));
  const months = differenceInCalendarMonths(start, now);
  const years = Math.floor(months / 12);
  const values = { years, months, days };
  const labels = {
    years: values.years === 1 ? "año" : "años",
    months: values.months === 1 ? "mes" : "meses",
    days: values.days === 1 ? "día" : "días"
  };

  timeValue.textContent = values[mode].toLocaleString("es-MX");
  timeUnit.textContent = labels[mode];
  timeDetail.textContent = `Desde ${start.toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" })}.`;

  timeOptions.forEach((button) => {
    const isActive = button.dataset.mode === mode;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

timeOptions.forEach((button) => {
  button.addEventListener("click", () => updateTimeTogether(button.dataset.mode));
});
updateTimeTogether();

const openFinalLetter = document.querySelector("#openFinalLetter");
const finalLetter = document.querySelector("#finalLetter");

if (openFinalLetter && finalLetter) {
  openFinalLetter.addEventListener("click", () => {
    openFinalLetter.classList.add("open");
    openFinalLetter.setAttribute("aria-expanded", "true");
    finalLetter.classList.remove("letter-hidden");
    window.setTimeout(() => finalLetter.scrollIntoView({ behavior: "smooth", block: "center" }), 350);
  });
}

STORY.forEach((moment, index) => {
  const article = document.createElement("article");
  article.className = "story-moment";
  article.innerHTML = `
    <div class="story-photo"><span class="photo-number">${String(index + 1).padStart(2, "0")}</span><img src="${moment.imagen}" alt="${moment.alt}" loading="lazy"></div>
    <div class="story-copy"><span class="story-date">${moment.fecha}</span><h2>${moment.titulo}</h2><p>${moment.texto}</p></div>`;
  timeline.appendChild(article);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add("visible"); });
}, { threshold: 0.16 });
document.querySelectorAll(".story-moment").forEach((item) => observer.observe(item));

const particles = document.querySelector("#particles");
for (let i = 0; i < 16; i += 1) {
  const span = document.createElement("span");
  span.className = "particle";
  span.textContent = ["♡", "✦", "⋆"][i % 3];
  span.style.left = `${Math.random() * 100}%`;
  span.style.animationDuration = `${10 + Math.random() * 10}s`;
  span.style.animationDelay = `${-Math.random() * 12}s`;
  particles.appendChild(span);
}
