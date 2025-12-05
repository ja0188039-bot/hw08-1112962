let board = Array(9).fill(null);
let current = 'X';
let gameOver = false;

let scoreX = 0;
let scoreO = 0;
let scoreDraw = 0;

const cells = document.querySelectorAll('.cell');
const turnText = document.getElementById('turnText');
const messageEl = document.getElementById('message');

const scoreXEl = document.getElementById('scoreX');
const scoreOEl = document.getElementById('scoreO');
const scoreDrawEl = document.getElementById('scoreDraw');

const btnReset = document.getElementById('btnReset');
const btnResetScore = document.getElementById('btnResetScore');

const lines = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

cells.forEach(cell => {
  cell.addEventListener('click', () => {
    const i = Number(cell.dataset.index);
    if (board[i] || gameOver) return;

    board[i] = current;
    cell.textContent = current;
    cell.classList.add(current.toLowerCase());

    const win = checkWin();
    if (win) {
      gameOver = true;
      messageEl.textContent = current + " 勝利!";
      updateScore(current);
      return;
    }

    if (board.every(v => v)) {
      gameOver = true;
      messageEl.textContent = "平手!";
      updateScore('draw');
      return;
    }

    current = current === 'X' ? 'O' : 'X';
    turnText.textContent = "目前輪到：" + current;
  });
});

btnReset.onclick = () => {
  board = Array(9).fill(null);
  gameOver = false;
  current = 'X';
  turnText.textContent = "目前輪到：X";
  messageEl.textContent = "";
  cells.forEach(c => {
    c.textContent = "";
    c.className = "cell";
  });
};

btnResetScore.onclick = () => {
  scoreX = 0;
  scoreO = 0;
  scoreDraw = 0;
  renderScore();
};

function checkWin(){
  return lines.some(([a,b,c]) =>
    board[a] && board[a]===board[b] && board[b]===board[c]
  );
}

function updateScore(winner){
  if (winner === 'X') scoreX++;
  else if (winner === 'O') scoreO++;
  else scoreDraw++;
  renderScore();
}

function renderScore(){
  scoreXEl.textContent = scoreX;
  scoreOEl.textContent = scoreO;
  scoreDrawEl.textContent = scoreDraw;
}
