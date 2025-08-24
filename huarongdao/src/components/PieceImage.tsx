// 棋子形象组件
import React from 'react';
import styled from 'styled-components';
import { PieceType } from '../types/game';

interface PieceImageProps {
  type: PieceType;
  name: string;
}

const ImageContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
`;

const CharacterText = styled.div<{ $size: number }>`
  font-size: ${props => props.$size}px;
  font-weight: bold;
  color: white;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  font-family: 'KaiTi', 'STKaiti', 'serif';
  writing-mode: vertical-rl;
  text-orientation: upright;
  letter-spacing: 0.1em;
`;

const RoleIcon = styled.div<{ $color: string }>`
  width: 60%;
  height: 60%;
  background: ${props => props.$color};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.3);
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 5%;
    left: 5%;
    width: 90%;
    height: 90%;
    border-radius: 50%;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, transparent 50%);
  }
`;

// 获取角色图标内容
const getRoleContent = (type: PieceType): { text: string; size: number } => {
  switch (type) {
    case PieceType.CAOCAO:
      return { text: '曹操', size: 32 };
    case PieceType.GUANYU:
      return { text: '关羽', size: 24 };
    case PieceType.ZHANGFEI:
      return { text: '张飞', size: 20 };
    case PieceType.ZHAOYUN:
      return { text: '赵云', size: 20 };
    case PieceType.MACHAO:
      return { text: '马超', size: 20 };
    case PieceType.HUANGZHONG:
      return { text: '黄忠', size: 20 };
    case PieceType.SOLDIER:
      return { text: '兵', size: 20 };
    default:
      return { text: '?', size: 20 };
  }
};

// 获取角色特定的颜色
const getRoleColor = (type: PieceType): string => {
  switch (type) {
    case PieceType.CAOCAO:
      return '#8B0000'; // 深红色
    case PieceType.GUANYU:
      return '#228B22'; // 森林绿
    case PieceType.ZHANGFEI:
      return '#191970'; // 午夜蓝
    case PieceType.ZHAOYUN:
      return '#4682B4'; // 钢蓝
    case PieceType.MACHAO:
      return '#8B008B'; // 深洋红
    case PieceType.HUANGZHONG:
      return '#B8860B'; // 深金黄
    case PieceType.SOLDIER:
      return '#696969'; // 暗灰
    default:
      return '#333';
  }
};

const PieceImage: React.FC<PieceImageProps> = ({ type, name }) => {
  const { text, size } = getRoleContent(type);
  const color = getRoleColor(type);

  return (
    <ImageContainer>
      <RoleIcon $color={color}>
        <CharacterText $size={size}>
          {text}
        </CharacterText>
      </RoleIcon>
    </ImageContainer>
  );
};

export default PieceImage;