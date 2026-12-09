import { Menu } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import * as S from './styles';

export function Header() {
  const { initials, name } = portfolioData.header;

  return (
    <S.HeaderContainer>
      <S.UserInfo>
        <S.Avatar>{initials}</S.Avatar>
        <S.Name>{name}</S.Name>
      </S.UserInfo>
      <S.MenuButton>
        <Menu size={24} />
      </S.MenuButton>
    </S.HeaderContainer>
  );
}