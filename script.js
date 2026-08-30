// --- Pure game-logic functions (no DOM access, easy to unit test) ---

const GRID_SIZE = 20;
const CELL_COUNT = 20; // 400px canvas / 20px cells

function getNextHeadPosition(head, direction) {
  switch (direction) {
    case "up":
      return { x: head.x, y: head.y - 1 };
    case "down":
      return { x: head.x, y: head.y + 1 };
    case "left":
      return { x: head.x - 1, y: head.y };
    case "right":
      return { x: head.x + 1, y: head.y };
    default:
      throw new Error(`Unknown direction: ${direction}`);
  }
}

function isWallCollision(position, cellCount = CELL_COUNT) {
  return (
    position.x < 0 ||
    position.y < 0 ||
    position.x >= cellCount ||
    position.y >= cellCount
  );
}

function isSelfCollision(position, body) {
  return body.some((segment) => segment.x === position.x && segment.y === position.y);
}

function isFoodEaten(head, food) {
  return head.x === food.x && head.y === food.y;
}

function isOppositeDirection(current, next) {
  const opposites = { up: "down", down: "up", left: "right", right: "left" };
  return opposites[current] === next;
}

if (typeof module !== "undefined") {
  module.exports = {
    getNextHeadPosition,
    isWallCollision,
    isSelfCollision,
    isFoodEaten,
    isOppositeDirection,
    CELL_COUNT,
  };
}

// --- Rendering / game loop (only runs in the browser) ---

if (typeof document !== "undefined") {
  const canvas = document.getElementById("board");
  const ctx = canvas.getContext("2d");
  const scoreEl = document.getElementById("score");
  const statusEl = document.getElementById("status");

  let snake, direction, nextDirection, food, score, gameOver, loopId;

  function randomFood(body) {
    let position;
    do {
      position = {
        x: Math.floor(Math.random() * CELL_COUNT),
        y: Math.floor(Math.random() * CELL_COUNT),
      };
    } while (isSelfCollision(position, body));
    return position;
  }

  function resetGame() {
    snake = [{ x: 10, y: 10 }];
    direction = "right";
    nextDirection = "right";
    food = randomFood(snake);
    score = 0;
    gameOver = false;
    scoreEl.textContent = `Score: ${score}`;
    statusEl.textContent = "";
    if (loopId) clearInterval(loopId);
    loopId = setInterval(tick, 100);
  }

  function tick() {
    direction = nextDirection;
    const head = getNextHeadPosition(snake[0], direction);

    if (isWallCollision(head) || isSelfCollision(head, snake)) {
      gameOver = true;
      statusEl.textContent = "Game over! Press space to restart.";
      clearInterval(loopId);
      return;
    }

    snake.unshift(head);

    if (isFoodEaten(head, food)) {
      score += 1;
      scoreEl.textContent = `Score: ${score}`;
      food = randomFood(snake);
    } else {
      snake.pop();
    }

    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#f38ba8";
    ctx.fillRect(food.x * GRID_SIZE, food.y * GRID_SIZE, GRID_SIZE - 1, GRID_SIZE - 1);

    ctx.fillStyle = "#a6e3a1";
    snake.forEach((segment) => {
      ctx.fillRect(segment.x * GRID_SIZE, segment.y * GRID_SIZE, GRID_SIZE - 1, GRID_SIZE - 1);
    });
  }

  document.addEventListener("keydown", (event) => {
    const keyToDirection = {
      ArrowUp: "up",
      ArrowDown: "down",
      ArrowLeft: "left",
      ArrowRight: "right",
    };

    if (event.code === "Space") {
      resetGame();
      return;
    }

    const requested = keyToDirection[event.key];
    if (requested && !isOppositeDirection(direction, requested)) {
      nextDirection = requested;
    }
  });

  resetGame();
  draw();
}
