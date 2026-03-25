// PARTICLES
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
class Particle {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.radius = Math.random() * 1.5;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (
      this.x < 0 ||
      this.x > canvas.width ||
      this.y < 0 ||
      this.y > canvas.height
    )
      this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(56, 189, 248, 0.3)";
    ctx.fill();
  }
}
for (let i = 0; i < 70; i++) particles.push(new Particle());
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animate);
}
animate();

// SKILL SWITCHER (SMOOTH)
const skills = [
  { icon: "🌐", label: "Web Development" },

  { icon: "🤖", label: "IoT Arduino" },
  { icon: "🛡️", label: "Cyber Security" },
];
let skillIndex = 0;
const pillContent = document.getElementById("pill-content");
const pillIcon = document.getElementById("pill-icon");
const pillText = document.getElementById("pill-text");

function switchSkill() {
  pillContent.classList.add("switching");
  setTimeout(() => {
    skillIndex = (skillIndex + 1) % skills.length;
    pillIcon.textContent = skills[skillIndex].icon;
    pillText.textContent = skills[skillIndex].label;
    pillContent.classList.remove("switching");
  }, 400);
}
setInterval(switchSkill, 2500);

// REVEAL ON SCROLL
function reveal() {
  const reveals = document.querySelectorAll(".reveal-on-scroll");
  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) el.classList.add("active");
  });
}
window.addEventListener("scroll", reveal);
document.addEventListener("DOMContentLoaded", reveal);
