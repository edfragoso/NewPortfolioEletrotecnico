// src/components/Header/styles.ts
import styled, { keyframes, css } from 'styled-components';

const slideIn = keyframes`
  from { transform: translateX(-100%); }
  to   { transform: translateX(0); }
`;

export const HeaderContainer = styled.header`
  background-color: var(--bg-surface);
  padding: 1rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--bg-surface-elevated);
  position: sticky;
  top: 0;
  z-index: 20;

  @media (min-width: 768px) {
    padding: 1.5rem 2.5rem;
  }
`;

export const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const Avatar = styled.div`
  width: 40px;
  height: 40px;
  background-color: var(--accent);
  color: var(--bg-main);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.1rem;
`;

export const Name = styled.h1`
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: 0.5px;

  @media (min-width: 768px) {
    font-size: 1.1rem;
  }
`;

/* Navegação horizontal — visível apenas no desktop */
export const DesktopNav = styled.nav`
  display: none;

  @media (min-width: 768px) {
    display: flex;
    gap: 2rem;
    align-items: center;
  }
`;

export const NavLink = styled.a`
  color: var(--text-secondary);
  font-size: 0.9rem;
  font-weight: 500;
  transition: color 0.2s;

  &:hover {
    color: var(--accent);
  }
`;

/* Botão hambúrguer — visível apenas no mobile */
export const MenuButton = styled.button`
  background: transparent;
  border: none;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 30;

  @media (min-width: 768px) {
    display: none;
  }
`;

/* Overlay escuro atrás do menu */
export const Overlay = styled.div<{ $isOpen: boolean }>`
  display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')};
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 25;

  @media (min-width: 768px) {
    display: none;
  }
`;

/* Drawer lateral */
export const MobileMenu = styled.nav<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 75%;
  max-width: 300px;
  background-color: var(--bg-surface);
  z-index: 30;
  padding: 5rem 1.5rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.5);
  transform: translateX(-100%);

  ${({ $isOpen }) =>
    $isOpen &&
    css`
      animation: ${slideIn} 0.25s ease forwards;
    `}

  @media (min-width: 768px) {
    display: none;
  }
`;

export const MobileNavLink = styled.a`
  color: var(--text-primary);
  font-size: 1rem;
  font-weight: 500;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--bg-surface-elevated);
  transition: color 0.2s;

  &:hover {
    color: var(--accent);
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: transparent;
  border: none;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
`;