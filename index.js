let score = JSON.parse(localStorage.getItem("score")) || {
  win: 0,
  lost: 0,
  tie: 0,
};

updateScore();

document.querySelectorAll(".choice-button").forEach((button) => {
  button.addEventListener("click", () => {
    const userMove = button.dataset.choice;
    const computerMove = generateComputerChoice();
    const result = getResult(userMove, computerMove);
    showResult(userMove, computerMove, result);
  });
});

function generateComputerChoice() {
  const choices = ["Bat", "Ball", "Stump"];
  return choices[Math.floor(Math.random() * choices.length)];
}

function getResult(user, computer) {
  if (user === computer) {
    score.tie++;
    return "It's a Tie 🤝";
  }

  if (
    (user === "Bat" && computer === "Ball") ||
    (user === "Ball" && computer === "Stump") ||
    (user === "Stump" && computer === "Bat")
  ) {
    score.win++;
    return "You Win 🎉";
  } else {
    score.lost++;
    return "Computer Wins 🤖";
  }
}

function showResult(user, computer, result) {
  localStorage.setItem("score", JSON.stringify(score));

  document.getElementById("user-move").innerText = `You chose: ${user}`;
  document.getElementById("computer-move").innerText = `Computer chose: ${computer}`;
  document.getElementById("result").innerText = result;

  updateScore();
}

function updateScore() {
  document.getElementById(
    "score"
  ).innerText = `Wins: ${score.win} | Losses: ${score.lost} | Ties: ${score.tie}`;
}

function resetGame() {
  score = { win: 0, lost: 0, tie: 0 };
  localStorage.removeItem("score");
  updateScore();

  document.getElementById("user-move").innerText = "";
  document.getElementById("computer-move").innerText = "";
  document.getElementById("result").innerText = "Game Reset 🔄";
}
