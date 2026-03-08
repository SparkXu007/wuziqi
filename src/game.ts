// 游戏类型定义
export type Player = 1 | 2;
export type Cell = 0 | Player;

export class Wuziqi {
  private board: Cell[][] = [];
  private currentPlayer: Player = 1;
  private gameOver = false;
  private readonly size = 15;

  constructor() {
    this.reset();
  }

  // 重置游戏
  reset(): void {
    this.board = Array(this.size).fill(0).map(() => Array(this.size).fill(0));
    this.currentPlayer = 1;
    this.gameOver = false;
  }

  // 落子
  play(row: number, col: number): boolean {
    if (this.gameOver || this.board[row][col] !== 0) return false;

    this.board[row][col] = this.currentPlayer;

    if (this.checkWin(row, col)) {
      this.gameOver = true;
      return true;
    }

    this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
    return false;
  }

  // 检查是否获胜
  private checkWin(row: number, col: number): boolean {
    const directions = [[1, 0], [0, 1], [1, 1], [1, -1]];

    for (const [dx, dy] of directions) {
      let count = 1;
      count += this.countDirection(row, col, dx, dy);
      count += this.countDirection(row, col, -dx, -dy);
      if (count >= 5) return true;
    }
    return false;
  }

  // 计算某个方向的连续棋子数
  private countDirection(row: number, col: number, dx: number, dy: number): number {
    let count = 0;
    let r = row + dx;
    let c = col + dy;

    while (r >= 0 && r < this.size && c >= 0 && c < this.size &&
           this.board[r][c] === this.currentPlayer) {
      count++;
      r += dx;
      c += dy;
    }
    return count;
  }

  getBoard(): Cell[][] {
    return this.board;
  }

  getCurrentPlayer(): Player {
    return this.currentPlayer;
  }

  isGameOver(): boolean {
    return this.gameOver;
  }
}
