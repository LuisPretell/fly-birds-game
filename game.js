let canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");

let playerName = "";
let playerAvatar = "🐦";
let bird;
let pipes = [];
let score = 0;
let gameOver = false;
let frames = 0;

// ✅ Menú: seleccionar avatar y nombre
window.onload = () => {
  document.querySelectorAll(".avatar-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      let nameInput = document.getElementById("playerName").value.trim();
      if (nameInput === "") {
        alert("Por favor ingresa tu nombre");
        return;
      }
      playerName = nameInput;
      playerAvatar = btn.dataset.avatar;
      document.getElementById("menu").style.display = "none";
      startGame();
    });
  });
};

function startGame() {
  bird = new Bird(playerAvatar);
  pipes = [];
  score = 0;
  gameOver = false;
  frames = 0;
  animate();
}

function endGame() {
  gameOver = true;
  saveHistory(playerName, score);
  setTimeout(() => {
    document.getElementById("menu").style.display = "block";
    document.getElementById("playerName").value = "";
  }, 800);
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Fondo
  ctx.fillStyle = "#87ceeb";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Nubes
  ctx.fillStyle = "white";
  ctx.beginPath();
  ctx.arc(100, 100, 30, 0, Math.PI * 2);
  ctx.arc(130, 100, 40, 0, Math.PI * 2);
  ctx.arc(160, 100, 30, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(300, 150, 25, 0, Math.PI * 2);
  ctx.arc(330, 150, 35, 0, Math.PI * 2);
  ctx.arc(360, 150, 25, 0, Math.PI * 2);
  ctx.fill();

  // Bird
  bird.update();
  bird.draw(ctx);

  // Pipes
  if (frames % 90 === 0) {
    pipes.push(new Pipe());
  }

  pipes.forEach((pipe, i) => {
    pipe.update();
    pipe.draw(ctx);

    if (pipe.collides(bird)) {
      endGame();
    }

    if (!pipe.passed && pipe.x + pipe.width < bird.x) {
      score++;
      pipe.passed = true;
    }

    if (pipe.x + pipe.width < 0) {
      pipes.splice(i, 1);
    }
  });

  // Score
  ctx.fillStyle = "black";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 10, 30);

  // Suelo/techo
  if (bird.y + bird.height >= canvas.height || bird.y <= 0) {
    endGame();
  }

  frames++;
  if (!gameOver) {
    requestAnimationFrame(animate);
  }
}

// ✅ Controles
document.addEventListener("keydown", () => {
  if (!gameOver && bird) {
    bird.flap();
  }
});

canvas.addEventListener("touchstart", () => {
  if (!gameOver && bird) {
    bird.flap();
  }
});

document.getElementById("jumpBtn").addEventListener("click", () => {
  if (!gameOver && bird) {
    bird.flap();
  }
});
