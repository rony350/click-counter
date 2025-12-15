let score = 0;
let timeLeft = 5;
let gameStarted = false;

const btn = document.getElementById("clickBtn");
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");

btn.addEventListener("click", () => {
  if (!gameStarted) {
    startGame();
    gameStarted = true;
  }
  score++;
  scoreText.textContent = "Score: " + score;
});

function startGame() {
  const timer = setInterval(() => {
    timeLeft--;
    timeText.textContent = "Time: " + timeLeft + "s";

    if (timeLeft === 0) {
      clearInterval(timer);
      btn.disabled = true;
      timeText.textContent = "⏰ Time up!";
    }
  }, 1000);
}

