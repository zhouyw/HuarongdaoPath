// 棋盘组件
import React from 'react';
import styled from 'styled-components';
import { BOARD_CONFIG } from '../data/pieces';
import { Position } from '../types/game';

interface BoardProps {
  onCellClick: (x: number, y: number) => void;
  possibleMoves?: Position[];
}

const BoardContainer = styled.div`
  position: relative;
  width: ${BOARD_CONFIG.width * BOARD_CONFIG.cellSize}px;
  height: ${BOARD_CONFIG.height * BOARD_CONFIG.cellSize}px;
  background: linear-gradient(135deg, #8B7355 0%, #A0826D 50%, #8B7355 100%);
  border: 8px solid #5D4E37;
  border-radius: 15px;
  box-shadow: 
    inset 0 0 20px rgba(0, 0, 0, 0.3),
    0 10px 30px rgba(0, 0, 0, 0.5);
  margin: 20px auto;
`;

const Grid = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: grid;
  grid-template-columns: repeat(${BOARD_CONFIG.width}, 1fr);
  grid-template-rows: repeat(${BOARD_CONFIG.height}, 1fr);
`;

const Cell = styled.div<{ $isPossibleMove: boolean }>`
  border: 1px solid rgba(0, 0, 0, 0.2);
  background: ${props => props.$isPossibleMove 
    ? 'rgba(255, 215, 0, 0.3)' 
    : 'transparent'};
  cursor: ${props => props.$isPossibleMove ? 'pointer' : 'default'};
  transition: background 0.3s ease;

  &:hover {
    background: ${props => props.$isPossibleMove 
      ? 'rgba(255, 215, 0, 0.5)' 
      : 'rgba(255, 255, 255, 0.1)'};
  }
`;

// 装饰角
const Corner = styled.div<{ $position: string }>`
  position: absolute;
  width: 40px;
  height: 40px;
  background: #FFD700;
  
  ${props => {
    switch (props.$position) {
      case 'top-left':
        return 'top: -4px; left: -4px; border-radius: 0 0 15px 0;';
      case 'top-right':
        return 'top: -4px; right: -4px; border-radius: 0 0 0 15px;';
      case 'bottom-left':
        return 'bottom: -4px; left: -4px; border-radius: 0 15px 0 0;';
      case 'bottom-right':
        return 'bottom: -4px; right: -4px; border-radius: 15px 0 0 0;';
      default:
        return '';
    }
  }}

  &::after {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    background: #8B7355;
    ${props => {
      switch (props.$position) {
        case 'top-left':
          return 'bottom: 5px; right: 5px; border-radius: 50%;';
        case 'top-right':
          return 'bottom: 5px; left: 5px; border-radius: 50%;';
        case 'bottom-left':
          return 'top: 5px; right: 5px; border-radius: 50%;';
        case 'bottom-right':
          return 'top: 5px; left: 5px; border-radius: 50%;';
        default:
          return '';
      }
    }}
  }
`;

// 出口标记
const ExitMarker = styled.div`
  position: absolute;
  bottom: -8px;
  left: ${BOARD_CONFIG.cellSize + 5}px;
  width: ${BOARD_CONFIG.cellSize * 2 - 10}px;
  height: 16px;
  background: #FFD700;
  border-radius: 0 0 10px 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
  color: #5D4E37;
  font-family: 'KaiTi', 'STKaiti', 'serif';

  &::before,
  &::after {
    content: '►';
    position: absolute;
    font-size: 16px;
  }

  &::before {
    left: 10px;
  }

  &::after {
    right: 10px;
    transform: rotate(180deg);
  }
`;

const Board: React.FC<BoardProps> = ({ onCellClick, possibleMoves = [] }) => {
  const isPossibleMove = (x: number, y: number) => {
    return possibleMoves.some(move => move.x === x && move.y === y);
  };

  return (
    <BoardContainer>
      <Grid>
        {Array.from({ length: BOARD_CONFIG.height }, (_, y) =>
          Array.from({ length: BOARD_CONFIG.width }, (_, x) => (
            <Cell
              key={`${x}-${y}`}
              $isPossibleMove={isPossibleMove(x, y)}
              onClick={() => onCellClick(x, y)}
            />
          ))
        )}
      </Grid>
      
      {/* 装饰角 */}
      <Corner $position="top-left" />
      <Corner $position="top-right" />
      <Corner $position="bottom-left" />
      <Corner $position="bottom-right" />
      
      {/* 出口标记 */}
      <ExitMarker>出口</ExitMarker>
    </BoardContainer>
  );
};

export default Board;