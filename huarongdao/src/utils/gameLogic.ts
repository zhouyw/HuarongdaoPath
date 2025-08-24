// 游戏逻辑函数
import { Piece, Position } from '../types/game';
import { BOARD_CONFIG } from '../data/pieces';

// 检查位置是否在棋盘内
export function isInBoard(x: number, y: number, width: number, height: number): boolean {
  return x >= 0 && y >= 0 && x + width <= BOARD_CONFIG.width && y + height <= BOARD_CONFIG.height;
}

// 检查两个棋子是否重叠
export function isOverlapping(piece1: Piece, piece2: Piece): boolean {
  return !(
    piece1.x + piece1.width <= piece2.x ||
    piece2.x + piece2.width <= piece1.x ||
    piece1.y + piece1.height <= piece2.y ||
    piece2.y + piece2.height <= piece1.y
  );
}

// 检查棋子是否可以移动到指定位置
export function canMoveTo(piece: Piece, newX: number, newY: number, allPieces: Piece[]): boolean {
  // 检查是否在棋盘内
  if (!isInBoard(newX, newY, piece.width, piece.height)) {
    return false;
  }

  // 创建一个临时棋子来检查碰撞
  const tempPiece: Piece = { ...piece, x: newX, y: newY };

  // 检查是否与其他棋子重叠
  for (const otherPiece of allPieces) {
    if (otherPiece.id !== piece.id && isOverlapping(tempPiece, otherPiece)) {
      return false;
    }
  }

  return true;
}

// 获取棋子可能的移动方向和距离
export function getPossibleMoves(piece: Piece, allPieces: Piece[]): Position[] {
  const moves: Position[] = [];
  const directions = [
    { dx: 0, dy: -1 }, // 上
    { dx: 0, dy: 1 },  // 下
    { dx: -1, dy: 0 }, // 左
    { dx: 1, dy: 0 }   // 右
  ];

  for (const { dx, dy } of directions) {
    let distance = 1;
    let canMove = true;

    // 在每个方向上检查能移动多远
    while (canMove) {
      const newX = piece.x + dx * distance;
      const newY = piece.y + dy * distance;

      if (canMoveTo(piece, newX, newY, allPieces)) {
        moves.push({ x: newX, y: newY });
        distance++;
      } else {
        canMove = false;
      }
    }
  }

  return moves;
}

// 检查是否获胜（曹操到达底部中间位置）
export function checkWin(pieces: Piece[]): boolean {
  const caocao = pieces.find(p => p.id === 'caocao');
  if (!caocao) return false;

  // 曹操需要移动到底部中间位置（x: 1, y: 3）
  return caocao.x === 1 && caocao.y === 3;
}

// 获取占用的格子
export function getOccupiedCells(pieces: Piece[]): boolean[][] {
  const occupied: boolean[][] = Array(BOARD_CONFIG.height)
    .fill(null)
    .map(() => Array(BOARD_CONFIG.width).fill(false));

  for (const piece of pieces) {
    for (let y = piece.y; y < piece.y + piece.height; y++) {
      for (let x = piece.x; x < piece.x + piece.width; x++) {
        if (x >= 0 && x < BOARD_CONFIG.width && y >= 0 && y < BOARD_CONFIG.height) {
          occupied[y][x] = true;
        }
      }
    }
  }

  return occupied;
}

// 检查某个位置是否为空
export function isPositionEmpty(x: number, y: number, pieces: Piece[]): boolean {
  if (!isInBoard(x, y, 1, 1)) return false;

  for (const piece of pieces) {
    if (x >= piece.x && x < piece.x + piece.width &&
        y >= piece.y && y < piece.y + piece.height) {
      return false;
    }
  }

  return true;
}

// 找到点击位置对应的棋子
export function findPieceAtPosition(x: number, y: number, pieces: Piece[]): Piece | null {
  // 从后往前遍历，确保上层棋子优先被选中
  for (let i = pieces.length - 1; i >= 0; i--) {
    const piece = pieces[i];
    if (x >= piece.x && x < piece.x + piece.width &&
        y >= piece.y && y < piece.y + piece.height) {
      return piece;
    }
  }
  return null;
}