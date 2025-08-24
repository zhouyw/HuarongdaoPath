// 游戏类型定义

// 棋子类型
export enum PieceType {
  CAOCAO = 'caocao',      // 曹操 2x2
  GUANYU = 'guanyu',      // 关羽 2x1 (横)
  ZHANGFEI = 'zhangfei',  // 张飞 1x2 (竖)
  ZHAOYUN = 'zhaoyun',    // 赵云 1x2 (竖)
  MACHAO = 'machao',      // 马超 1x2 (竖)
  HUANGZHONG = 'huangzhong', // 黄忠 1x2 (竖)
  SOLDIER = 'soldier'     // 小兵 1x1
}

// 棋子数据
export interface Piece {
  id: string;
  type: PieceType;
  name: string;
  width: number;  // 宽度（格子数）
  height: number; // 高度（格子数）
  x: number;      // x坐标
  y: number;      // y坐标
  color: string;  // 棋子颜色
}

// 游戏状态
export interface GameState {
  pieces: Piece[];
  moves: number;
  isWin: boolean;
}

// 关卡数据
export interface Level {
  id: number;
  name: string;
  pieces: Piece[];
  minMoves: number; // 最少步数
}

// 坐标位置
export interface Position {
  x: number;
  y: number;
}