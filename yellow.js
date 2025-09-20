const flowersContainer = document.getElementById("flowers");

function createFlower() {
  const flower = document.createElement("div");
  flower.classList.add("flower-random");
  flower.textContent = "🌻"; // emoji flor amarilla

  // posición aleatoria
  flower.style.left = Math.random() * window.innerWidth + "px";

  // tamaño aleatorio
  flower.style.fontSize = 20 + Math.random() * 40 + "px";

  // duración aleatoria
  flower.style.animationDuration = 6 + Math.random() * 6 + "s";

  flowersContainer.appendChild(flower);

  // eliminar después de animar
  setTimeout(() => flower.remove(), 12000);
}

// generar flores cada segundo
setInterval(createFlower, 1000);

