const canvas = document.getElementById("loveCanvas");
const ctx = canvas.getContext("2d");

// Función para ajustar canvas al tamaño de la ventana
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

// Inicializa el tamaño
resizeCanvas();

// Reajusta el canvas cuando cambie el tamaño de la ventana
window.addEventListener("resize", resizeCanvas);

let hearts = [];

function createFallingHeart() {
  const x = Math.random() * canvas.width;
  const size = 20 + Math.random() * 10;
  const speed = 1 + Math.random() * 2;
  hearts.push({ x, y: 0, size, speed, explosion: false });
}

function drawHeart(x, y, size) {
  ctx.fillStyle = "#ff69b4";
  ctx.font = `${size}px Arial`;
  ctx.fillText("Te amo", x, y);
}

function updateHearts() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hearts.forEach((h, i) => {
    if (h.explosion) {
      h.x += h.speedX;
      h.y += h.speedY;
      h.speedY += 0.1;
    } else {
      h.y += h.speed;
    }
    drawHeart(h.x, h.y, h.size);

    if (h.y > canvas.height + 50 || h.x < -100 || h.x > canvas.width + 100) {
      hearts.splice(i, 1);
    }
  });
}

function loop() {
  updateHearts();
  requestAnimationFrame(loop);
}

setInterval(createFallingHeart, 80);
loop();

canvas.addEventListener("click", (e) => {
  for (let i = 0; i < 25; i++) {
    const angle = Math.random() * 2 * Math.PI;
    const speed = 2 + Math.random() * 3;
    const size = 12 + Math.random() * 10;
    hearts.push({
      x: e.clientX,
      y: e.clientY,
      size,
      speedX: Math.cos(angle) * speed,
      speedY: Math.sin(angle) * speed,
      explosion: true
    });
  }
});
