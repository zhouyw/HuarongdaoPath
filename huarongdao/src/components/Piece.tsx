// 棋子组件
import React from 'react';
import styled, { css } from 'styled-components';
import { Piece as PieceType } from '../types/game';
import { BOARD_CONFIG } from '../data/pieces';
import PieceImage from './PieceImage';

interface PieceProps {
  piece: PieceType;
  isSelected: boolean;
  isPossibleMove?: boolean;
  onClick: () => void;
}

interface StyledPieceProps {
  $x: number;
  $y: number;
  $width: number;
  $height: number;
  $color: string;
  $isSelected: boolean;
  $isPossibleMove?: boolean;
}

const StyledPiece = styled.div<StyledPieceProps>`
  position: absolute;
  left: ${props => props.$x * BOARD_CONFIG.cellSize}px;
  top: ${props => props.$y * BOARD_CONFIG.cellSize}px;
  width: ${props => props.$width * BOARD_CONFIG.cellSize - 6}px;
  height: ${props => props.$height * BOARD_CONFIG.cellSize - 6}px;
  margin: 3px;
  background: ${props => props.$color};
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
  z-index: 10;

  ${props => props.$isSelected && css`
    box-shadow: 0 0 20px rgba(255, 215, 0, 0.8), 0 6px 12px rgba(0, 0, 0, 0.4);
    transform: scale(1.05);
    z-index: 20;
  `}

  ${props => props.$isPossibleMove && css`
    opacity: 0.6;
    border: 2px dashed #FFD700;
  `}

  &:hover {
    transform: ${props => props.$isSelected ? 'scale(1.05)' : 'scale(1.02)'};
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.4);
  }

  &:active {
    transform: scale(0.98);
  }

  /* 古典风格装饰 */
  &::before {
    content: '';
    position: absolute;
    top: 5px;
    left: 5px;
    right: 5px;
    bottom: 5px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-radius: 8px;
    pointer-events: none;
  }

  /* 角标装饰 */
  &::after {
    content: '';
    position: absolute;
    top: -2px;
    right: -2px;
    width: 20px;
    height: 20px;
    background: linear-gradient(135deg, gold 0%, transparent 50%);
    border-radius: 0 8px 0 8px;
    opacity: ${props => props.$isSelected ? 1 : 0};
    transition: opacity 0.3s ease;
  }
`;

const PieceName = styled.div`
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translateX(-50%);
  color: white;
  font-size: 14px;
  font-weight: bold;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
  font-family: 'KaiTi', 'STKaiti', 'serif';
`;

const Piece: React.FC<PieceProps> = ({ piece, isSelected, isPossibleMove, onClick }) => {
  return (
    <StyledPiece
      $x={piece.x}
      $y={piece.y}
      $width={piece.width}
      $height={piece.height}
      $color={piece.color}
      $isSelected={isSelected}
      $isPossibleMove={isPossibleMove}
      onClick={onClick}
    >
      <PieceImage type={piece.type} name={piece.name} />
      <PieceName>{piece.name}</PieceName>
    </StyledPiece>
  );
};

export default Piece;