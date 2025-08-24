// 棋子配置数据
import { PieceType } from '../types/game';

// 棋子基础配置
export const PIECE_CONFIG = {
  [PieceType.CAOCAO]: {
    name: '曹操',
    width: 2,
    height: 2,
    color: '#FF6B6B'
  },
  [PieceType.GUANYU]: {
    name: '关羽',
    width: 2,
    height: 1,
    color: '#4ECDC4'
  },
  [PieceType.ZHANGFEI]: {
    name: '张飞',
    width: 1,
    height: 2,
    color: '#45B7D1'
  },
  [PieceType.ZHAOYUN]: {
    name: '赵云',
    width: 1,
    height: 2,
    color: '#96CEB4'
  },
  [PieceType.MACHAO]: {
    name: '马超',
    width: 1,
    height: 2,
    color: '#DDA0DD'
  },
  [PieceType.HUANGZHONG]: {
    name: '黄忠',
    width: 1,
    height: 2,
    color: '#F4A460'
  },
  [PieceType.SOLDIER]: {
    name: '士兵',
    width: 1,
    height: 1,
    color: '#98D8C8'
  }
};

// 棋盘配置
export const BOARD_CONFIG = {
  width: 4,  // 棋盘宽度（格子数）
  height: 5, // 棋盘高度（格子数）
  cellSize: 100 // 每个格子的大小（像素）
};