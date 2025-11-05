const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const boxSize = 20;
canvas.width = 400;
canvas.height = 400;

let snake = [{ x: 200, y: 200 }];
let direction = "RIGHT";
let food = randomFood();
let score = 0;

document.addEventListener("keydown", changeDirection);

function changeDirection(e) {
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
}

function randomFood() {
  return {
    x: Math.floor(Math.random() * (canvas.width / boxSize)) * boxSize,
    y: Math.floor(Math.random() * (canvas.height / boxSize)) * boxSize,
  };
}

function drawBox(x, y, color) {
  ctx.fillStyle = color;
  ctx.shadowBlur = 15;
  ctx.shadowColor = color;
  ctx.fillRect(x, y, boxSize - 2, boxSize - 2);
}

function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw food
  drawBox(food.x, food.y, "#ff007f");

  // Move snake
  let head = { ...snake[0] };
  if (direction === "UP") head.y -= boxSize;
  if (direction === "DOWN") head.y += boxSize;
  if (direction === "LEFT") head.x -= boxSize;
  if (direction === "RIGHT") head.x += boxSize;

  // Game over if hits wall or self
  if (
    head.x < 0 ||
    head.x >= canvas.width ||
    head.y < 0 ||
    head.y >= canvas.height ||
    snake.some((s) => s.x === head.x && s.y === head.y)
  ) {
    alert("💀 Игра окончена! Очки: " + score);
    document.location.reload();
  }

  snake.unshift(head);

  // Check food
  if (head.x === food.x && head.y === food.y) {
    score++;
    document.getElementById("score").textContent = score;
    food = randomFood();
  } else {
    snake.pop();
  }

  // Draw snake
  snake.forEach((segment, i) => {
    const color = i === 0 ? "#00ffcc" : "#00bfff";
    drawBox(segment.x, segment.y, color);
  });
}

setInterval(update, 120);
