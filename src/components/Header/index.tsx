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

      {/* Navegação visível só no desktop */}
      <S.DesktopNav>
        <S.NavLink href="#trajetoria">Trajetória</S.NavLink>
        <S.NavLink href="#especialidades">Especialidades</S.NavLink>
        <S.NavLink href="#experiencia">Experiência</S.NavLink>
        <S.NavLink href="#contato">Contato</S.NavLink>
      </S.DesktopNav>

      {/* Botão visível só no mobile */}
      <S.MenuButton aria-label="Abrir menu">
        <Menu size={24} />
      </S.MenuButton>
    </S.HeaderContainer>
  );
}