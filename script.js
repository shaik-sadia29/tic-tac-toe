const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const PLAYER = "X";
const COMPUTER = "O";

const winConditions = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

statusText.textContent = "Your turn (X)";

cells.forEach(cell => cell.addEventListener("click", playerMove));
restartBtn.addEventListener("click", restartGame);

function playerMove() {
  const index = this.dataset.index;

  if (board[index] !== "" || !gameActive) return;

  makeMove(index, PLAYER);

  if (checkGameEnd(PLAYER)) return;

  setTimeout(computerMove, 500);
}

function computerMove() {
  let emptyCells = board
    .map((val, idx) => val === "" ? idx : null)
    .filter(val => val !== null);

  if (emptyCells.length === 0) return;

  const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  makeMove(randomIndex, COMPUTER);

  checkGameEnd(COMPUTER);
}

function makeMove(index, player) {
  board[index] = player;
  cells[index].textContent = player;
}

function checkGameEnd(player) {
  if (checkWinner(player)) {
    statusText.textContent = player === PLAYER ? "You Win! 🎉" : "Computer Wins 🤖";
    gameActive = false;
    return true;
  }

  if (!board.includes("")) {
    statusText.textContent = "It's a Draw!";
    gameActive = false;
    return true;
  }

  return false;
}

function checkWinner(player) {
  for (let condition of winConditions) {
    if (condition.every(index => board[index] === player)) {
      highlightWinningCells(condition);
      return true;
    }
  }
  return false;
}


function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;
  statusText.textContent = "Your turn (X)";

  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("win");
  });
}


function highlightWinningCells(indices) {
  indices.forEach(index => {
    cells[index].classList.add("win");
  });
}
