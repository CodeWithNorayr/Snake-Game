document.addEventListener("DOMContentLoaded", () => {

  const grid = document.querySelector(".grid");
  const width = 20;
  const scoreDisplay = document.getElementById("score");

  let score = 0;
  const squares = [];

  let snake = [2,1,0]; // head is first element
  let direction = 1;   // moving right

  let appleCurrentIndex = 0;

  // Create board
  function createBoard() {
    for (let i = 0; i < width * width; i++) {
      const square = document.createElement("div");
      square.id = i;
      grid.appendChild(square);
      squares.push(square);
    }
  }

  createBoard();

  // Generate apple
  function generateApple() {
    do {
      appleCurrentIndex = Math.floor(Math.random() * squares.length);
    } while (snake.includes(appleCurrentIndex));
  }

  generateApple();

  // Draw snake
  function drawTheSnake() {
    snake.forEach(index => {
      squares[index].classList.add("snake");
    });

    squares[snake[0]].classList.add("snake-head");
  }

  // Clear snake
  function clearSnake() {
    snake.forEach(index => {
      squares[index].classList.remove("snake");
      squares[index].classList.remove("snake-head");
    });
  }

  // Draw apple
  function drawAnApple() {
    squares[appleCurrentIndex].classList.add("apple");
  }

  function clearApple() {
    squares[appleCurrentIndex].classList.remove("apple");
  }

  // Movement logic
  function moveSnake() {

    const head = snake[0];
    let newHead = head + direction;

    // wall collision (simple)
    if (
      (direction === 1 && head % width === width - 1) || // right wall
      (direction === -1 && head % width === 0) ||        // left wall
      (newHead < 0 || newHead >= width * width)
    ) {
      alert("Game Over!");
      clearInterval(gameLoop);
      return;
    }

    // self collision
    if (snake.includes(newHead)) {
      alert("Game Over!");
      clearInterval(gameLoop);
      return;
    }

    snake.unshift(newHead);

    // eating apple
    if (newHead === appleCurrentIndex) {
      score++;
      scoreDisplay.textContent = score;

      clearApple();
      generateApple();
      drawAnApple();
    } else {
      snake.pop();
    }
  }

  // Direction control
  function control(e) {
    if (e.key === "ArrowRight") direction = 1;
    else if (e.key === "ArrowLeft") direction = -1;
    else if (e.key === "ArrowUp") direction = -width;
    else if (e.key === "ArrowDown") direction = width;
  }

  document.addEventListener("keydown", control);

  // Game loop
  function gameStep() {
    clearSnake();
    moveSnake();
    drawTheSnake();
  }

  const gameLoop = setInterval(gameStep, 200);

  // initial render
  drawAnApple();
  drawTheSnake();
});