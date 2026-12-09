import styled from 'styled-components';

export const TabsContainer = styled.div`
  display: flex;
  gap: 1rem;
  padding: 0 2rem;
  margin-bottom: 1.5rem;
`;

export const TabButton = styled.button<{ $active: boolean }>`
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  transition: all 0.2s ease;
  
  background-color: ${({ $active }) => $active ? 'var(--accent)' : 'transparent'};
  color: ${({ $active }) => $active ? 'var(--bg-main)' : 'var(--text-primary)'};
  border: 1px solid ${({ $active }) => $active ? 'var(--accent)' : 'var(--bg-surface-elevated)'};

  &:hover {
    opacity: 0.9;
  }
`;