// src/components/Header/index.tsx
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import * as S from './styles';

interface HeaderProps {
  onNavigate?: (tab: string) => void;
}

const navLinks = [
  { href: '#', label: 'Início' },
  { href: '#especialidades', label: 'Especialidades' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#projetos', label: 'Projetos' },
];

export function Header({ onNavigate }: HeaderProps) {
  const { initials, name } = portfolioData.header;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  const handleLinkClick = (href: string) => {
    // Antes de navegar, garante que a aba correta esteja ativa
    if (href === '#especialidades' || href === '#experiencia') {
      onNavigate?.('trajetoria');
    }
    if (href === '#projetos') {
      onNavigate?.('projetos');
    }
    closeMenu();
  };

  return (
    <>
      <S.HeaderContainer>
        <S.UserInfo>
          <S.Avatar>{initials}</S.Avatar>
          <S.Name>{name}</S.Name>
        </S.UserInfo>

        {/* Navegação desktop */}
        <S.DesktopNav>
          {navLinks.map((link) => (
            <S.NavLink
              key={link.href}
              href={link.href}
              onClick={() => handleLinkClick(link.href)}
            >
              {link.label}
            </S.NavLink>
          ))}
        </S.DesktopNav>

        {/* Botão hambúrguer (mobile) */}
        <S.MenuButton aria-label="Abrir menu" onClick={toggleMenu}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </S.MenuButton>
      </S.HeaderContainer>

      {/* Overlay + Drawer */}
      <S.Overlay $isOpen={isMenuOpen} onClick={closeMenu} />

      <S.MobileMenu $isOpen={isMenuOpen}>
        <S.CloseButton aria-label="Fechar menu" onClick={closeMenu}>
          <X size={22} />
        </S.CloseButton>

        {navLinks.map((link) => (
          <S.MobileNavLink
            key={link.href}
            href={link.href}
            onClick={() => handleLinkClick(link.href)}
          >
            {link.label}
          </S.MobileNavLink>
        ))}
      </S.MobileMenu>
    </>
  );
}