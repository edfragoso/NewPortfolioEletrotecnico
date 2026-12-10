import styled from 'styled-components';

export const HeaderContainer = styled.header`
  background-color: var(--bg-surface);
  padding: 1rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--bg-surface-elevated);
  position: sticky;
  top: 0;
  z-index: 10;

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

  @media (min-width: 768px) {
    display: none;
  }
`;