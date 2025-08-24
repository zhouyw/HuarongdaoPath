// 游戏主组件
import React, { useState, useCallback, useEffect } from 'react';
import styled from 'styled-components';
import Board from './Board';
import Piece from './Piece';
import { GameState, Piece as PieceType, Position } from '../types/game';
import { LEVELS, cloneLevel } from '../data/levels';
import { 
  canMoveTo, 
  getPossibleMoves, 
  checkWin, 
  findPieceAtPosition,
  isPositionEmpty 
} from '../utils/gameLogic';

const GameContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #2C1810 0%, #4A3426 50%, #2C1810 100%);
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Title = styled.h1`
  color: #FFD700;
  font-size: 48px;
  margin: 20px 0;
  text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.7);
  font-family: 'KaiTi', 'STKaiti', 'serif';
  letter-spacing: 0.2em;
`;

const GameInfo = styled.div`
  display: flex;
  gap: 30px;
  margin-bottom: 20px;
  color: #FFD700;
  font-size: 20px;
  font-family: 'KaiTi', 'STKaiti', 'serif';
`;

const InfoItem = styled.div`
  background: rgba(0, 0, 0, 0.3);
  padding: 10px 20px;
  border-radius: 10px;
  border: 2px solid #FFD700;
`;

const LevelSelector = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
`;

const LevelButton = styled.button<{ $isActive: boolean }>`
  padding: 10px 20px;
  font-size: 16px;
  font-family: 'KaiTi', 'STKaiti', 'serif';
  background: ${props => props.$isActive ? '#FFD700' : '#8B7355'};
  color: ${props => props.$isActive ? '#2C1810' : '#FFD700'};
  border: 2px solid #FFD700;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  }
`;

const ControlButton = styled.button`
  padding: 12px 24px;
  font-size: 18px;
  font-family: 'KaiTi', 'STKaiti', 'serif';
  background: #FFD700;
  color: #2C1810;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin: 0 10px;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const WinMessage = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(255, 215, 0, 0.95);
  color: #2C1810;
  padding: 40px 60px;
  border-radius: 20px;
  font-size: 36px;
  font-weight: bold;
  font-family: 'KaiTi', 'STKaiti', 'serif';
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  animation: bounceIn 0.6s ease;
  z-index: 1000;

  @keyframes bounceIn {
    0% { transform: translate(-50%, -50%) scale(0); }
    60% { transform: translate(-50%, -50%) scale(1.2); }
    100% { transform: translate(-50%, -50%) scale(1); }
  }
`;

const BoardWrapper = styled.div`
  position: relative;
`;

const Game: React.FC = () => {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [gameState, setGameState] = useState<GameState>({
    pieces: [],
    moves: 0,
    isWin: false
  });
  const [selectedPiece, setSelectedPiece] = useState<PieceType | null>(null);
  const [possibleMoves, setPossibleMoves] = useState<Position[]>([]);

  // 初始化关卡
  const initLevel = useCallback((levelId: number) => {
    const level = LEVELS.find(l => l.id === levelId);
    if (level) {
      const clonedLevel = cloneLevel(level);
      setGameState({
        pieces: clonedLevel.pieces,
        moves: 0,
        isWin: false
      });
      setSelectedPiece(null);
      setPossibleMoves([]);
    }
  }, []);

  // 组件挂载时初始化第一关
  useEffect(() => {
    initLevel(currentLevel);
  }, [currentLevel, initLevel]);

  // 处理棋子点击
  const handlePieceClick = useCallback((piece: PieceType) => {
    if (gameState.isWin) return;

    if (selectedPiece?.id === piece.id) {
      // 取消选中
      setSelectedPiece(null);
      setPossibleMoves([]);
    } else {
      // 选中新棋子
      setSelectedPiece(piece);
      const moves = getPossibleMoves(piece, gameState.pieces);
      setPossibleMoves(moves);
    }
  }, [selectedPiece, gameState.pieces, gameState.isWin]);

  // 处理棋盘格子点击
  const handleCellClick = useCallback((x: number, y: number) => {
    if (gameState.isWin) return;

    // 如果点击的是空格子且有选中的棋子
    if (selectedPiece && isPositionEmpty(x, y, gameState.pieces)) {
      // 检查是否是可能的移动位置
      const isPossible = possibleMoves.some(move => {
        // 检查点击的位置是否在可移动的棋子范围内
        return x >= move.x && x < move.x + selectedPiece.width &&
               y >= move.y && y < move.y + selectedPiece.height;
      });

      if (isPossible) {
        // 找到对应的移动位置
        const targetMove = possibleMoves.find(move => {
          return x >= move.x && x < move.x + selectedPiece.width &&
                 y >= move.y && y < move.y + selectedPiece.height;
        });

        if (targetMove && canMoveTo(selectedPiece, targetMove.x, targetMove.y, gameState.pieces)) {
          // 移动棋子
          const newPieces = gameState.pieces.map(p => {
            if (p.id === selectedPiece.id) {
              return { ...p, x: targetMove.x, y: targetMove.y };
            }
            return p;
          });

          const isWin = checkWin(newPieces);
          
          setGameState({
            pieces: newPieces,
            moves: gameState.moves + 1,
            isWin
          });
          
          setSelectedPiece(null);
          setPossibleMoves([]);
        }
      }
    } else {
      // 如果点击的是棋子
      const piece = findPieceAtPosition(x, y, gameState.pieces);
      if (piece) {
        handlePieceClick(piece);
      }
    }
  }, [selectedPiece, possibleMoves, gameState, handlePieceClick]);

  // 重置当前关卡
  const resetLevel = () => {
    initLevel(currentLevel);
  };

  // 切换关卡
  const changeLevel = (levelId: number) => {
    setCurrentLevel(levelId);
  };

  return (
    <GameContainer>
      <Title>华容道</Title>
      
      <LevelSelector>
        {LEVELS.map(level => (
          <LevelButton
            key={level.id}
            $isActive={level.id === currentLevel}
            onClick={() => changeLevel(level.id)}
          >
            {level.name}
          </LevelButton>
        ))}
      </LevelSelector>

      <GameInfo>
        <InfoItem>步数：{gameState.moves}</InfoItem>
        <InfoItem>最少步数：{LEVELS.find(l => l.id === currentLevel)?.minMoves || 0}</InfoItem>
      </GameInfo>

      <BoardWrapper>
        <Board 
          onCellClick={handleCellClick}
          possibleMoves={possibleMoves}
        />
        {gameState.pieces.map(piece => (
          <Piece
            key={piece.id}
            piece={piece}
            isSelected={selectedPiece?.id === piece.id}
            onClick={() => handlePieceClick(piece)}
          />
        ))}
      </BoardWrapper>

      <div style={{ marginTop: '20px' }}>
        <ControlButton onClick={resetLevel}>重新开始</ControlButton>
      </div>

      {gameState.isWin && (
        <WinMessage>
          恭喜通关！<br />
          用时 {gameState.moves} 步
        </WinMessage>
      )}
    </GameContainer>
  );
};

export default Game;