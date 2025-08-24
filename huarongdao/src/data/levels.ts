// 关卡数据
import { Level, Piece, PieceType } from '../types/game';

// 经典华容道布局
export const LEVELS: Level[] = [
  {
    id: 1,
    name: '横刀立马',
    minMoves: 81,
    pieces: [
      { id: 'caocao', type: PieceType.CAOCAO, name: '曹操', width: 2, height: 2, x: 1, y: 0, color: '#FF6B6B' },
      { id: 'guanyu', type: PieceType.GUANYU, name: '关羽', width: 2, height: 1, x: 1, y: 2, color: '#4ECDC4' },
      { id: 'zhangfei', type: PieceType.ZHANGFEI, name: '张飞', width: 1, height: 2, x: 0, y: 0, color: '#45B7D1' },
      { id: 'zhaoyun', type: PieceType.ZHAOYUN, name: '赵云', width: 1, height: 2, x: 3, y: 0, color: '#96CEB4' },
      { id: 'machao', type: PieceType.MACHAO, name: '马超', width: 1, height: 2, x: 0, y: 2, color: '#DDA0DD' },
      { id: 'huangzhong', type: PieceType.HUANGZHONG, name: '黄忠', width: 1, height: 2, x: 3, y: 2, color: '#F4A460' },
      { id: 'soldier1', type: PieceType.SOLDIER, name: '士兵', width: 1, height: 1, x: 0, y: 4, color: '#98D8C8' },
      { id: 'soldier2', type: PieceType.SOLDIER, name: '士兵', width: 1, height: 1, x: 1, y: 3, color: '#98D8C8' },
      { id: 'soldier3', type: PieceType.SOLDIER, name: '士兵', width: 1, height: 1, x: 2, y: 3, color: '#98D8C8' },
      { id: 'soldier4', type: PieceType.SOLDIER, name: '士兵', width: 1, height: 1, x: 3, y: 4, color: '#98D8C8' }
    ]
  },
  {
    id: 2,
    name: '兵将联防',
    minMoves: 73,
    pieces: [
      { id: 'caocao', type: PieceType.CAOCAO, name: '曹操', width: 2, height: 2, x: 1, y: 0, color: '#FF6B6B' },
      { id: 'guanyu', type: PieceType.GUANYU, name: '关羽', width: 2, height: 1, x: 1, y: 2, color: '#4ECDC4' },
      { id: 'zhangfei', type: PieceType.ZHANGFEI, name: '张飞', width: 1, height: 2, x: 0, y: 0, color: '#45B7D1' },
      { id: 'zhaoyun', type: PieceType.ZHAOYUN, name: '赵云', width: 1, height: 2, x: 3, y: 0, color: '#96CEB4' },
      { id: 'machao', type: PieceType.MACHAO, name: '马超', width: 1, height: 2, x: 0, y: 3, color: '#DDA0DD' },
      { id: 'huangzhong', type: PieceType.HUANGZHONG, name: '黄忠', width: 1, height: 2, x: 3, y: 3, color: '#F4A460' },
      { id: 'soldier1', type: PieceType.SOLDIER, name: '士兵', width: 1, height: 1, x: 0, y: 2, color: '#98D8C8' },
      { id: 'soldier2', type: PieceType.SOLDIER, name: '士兵', width: 1, height: 1, x: 1, y: 3, color: '#98D8C8' },
      { id: 'soldier3', type: PieceType.SOLDIER, name: '士兵', width: 1, height: 1, x: 2, y: 3, color: '#98D8C8' },
      { id: 'soldier4', type: PieceType.SOLDIER, name: '士兵', width: 1, height: 1, x: 3, y: 2, color: '#98D8C8' }
    ]
  },
  {
    id: 3,
    name: '齐头并进',
    minMoves: 60,
    pieces: [
      { id: 'caocao', type: PieceType.CAOCAO, name: '曹操', width: 2, height: 2, x: 1, y: 1, color: '#FF6B6B' },
      { id: 'guanyu', type: PieceType.GUANYU, name: '关羽', width: 2, height: 1, x: 1, y: 3, color: '#4ECDC4' },
      { id: 'zhangfei', type: PieceType.ZHANGFEI, name: '张飞', width: 1, height: 2, x: 0, y: 0, color: '#45B7D1' },
      { id: 'zhaoyun', type: PieceType.ZHAOYUN, name: '赵云', width: 1, height: 2, x: 3, y: 0, color: '#96CEB4' },
      { id: 'machao', type: PieceType.MACHAO, name: '马超', width: 1, height: 2, x: 0, y: 2, color: '#DDA0DD' },
      { id: 'huangzhong', type: PieceType.HUANGZHONG, name: '黄忠', width: 1, height: 2, x: 3, y: 2, color: '#F4A460' },
      { id: 'soldier1', type: PieceType.SOLDIER, name: '士兵', width: 1, height: 1, x: 1, y: 0, color: '#98D8C8' },
      { id: 'soldier2', type: PieceType.SOLDIER, name: '士兵', width: 1, height: 1, x: 2, y: 0, color: '#98D8C8' },
      { id: 'soldier3', type: PieceType.SOLDIER, name: '士兵', width: 1, height: 1, x: 0, y: 4, color: '#98D8C8' },
      { id: 'soldier4', type: PieceType.SOLDIER, name: '士兵', width: 1, height: 1, x: 3, y: 4, color: '#98D8C8' }
    ]
  }
];

// 获取关卡数据
export function getLevel(levelId: number): Level | undefined {
  return LEVELS.find(level => level.id === levelId);
}

// 深拷贝关卡数据（避免修改原始数据）
export function cloneLevel(level: Level): Level {
  return {
    ...level,
    pieces: level.pieces.map(piece => ({ ...piece }))
  };
}