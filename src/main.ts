import { Wuziqi } from './game';

const canvas = document.getElementById('board') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
const playerSpan = document.getElementById('player')!;
const resetBtn = document.getElementById('reset')!;

const game = new Wuziqi();
const cellSize = 40;
const padding = 20;

// 绘制棋盘
function drawBoard(): void {
  ctx.fillStyle = '#daa520';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#000';
  ctx.lineWidth = 1;

  for (let i = 0; i < 15; i++) {
    ctx.beginPath();
    ctx.moveTo(padding, padding + i * cellSize);
    ctx.lineTo(padding + 14 * cellSize, padding + i * cellSize);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(padding + i * cellSize, padding);
    ctx.lineTo(padding + i * cellSize, padding + 14 * cellSize);
    ctx.stroke();
  }
}

// 绘制棋子
function drawPieces(): void {
  const board = game.getBoard();

  for (let row = 0; row < 15; row++) {
    for (let col = 0; col < 15; col++) {
      if (board[row][col] !== 0) {
        ctx.beginPath();
        ctx.arc(padding + col * cellSize, padding + row * cellSize, 15, 0, Math.PI * 2);
        ctx.fillStyle = board[row][col] === 1 ? '#000' : '#fff';
        ctx.fill();
        ctx.strokeStyle = '#000';
        ctx.stroke();
      }
    }
  }
}

// 更新显示
function updateDisplay(): void {
  playerSpan.textContent = game.getCurrentPlayer() === 1 ? '黑方' : '白方';
}

// 渲染游戏
function render(): void {
  drawBoard();
  drawPieces();
  updateDisplay();
}

// 处理点击事件
canvas.addEventListener('click', (e) => {
  if (game.isGameOver()) return;

  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const col = Math.round((x - padding) / cellSize);
  const row = Math.round((y - padding) / cellSize);

  if (row >= 0 && row < 15 && col >= 0 && col < 15) {
    const win = game.play(row, col);
    render();

    if (win) {
      setTimeout(() => alert(`${game.getCurrentPlayer() === 1 ? '白方' : '黑方'}获胜！`), 100);
    }
  }
});

resetBtn.addEventListener('click', () => {
  game.reset();
  render();
});

render();
