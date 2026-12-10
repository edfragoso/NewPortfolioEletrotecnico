import styled from 'styled-components';

export const TabsContainer = styled.div`
  display: flex;
  gap: 0.75rem;
  padding: 0 1.5rem;
  margin: 1.5rem 0;
  flex-wrap: wrap;

  @media (min-width: 768px) {
    padding: 0 2.5rem;
    gap: 1rem;
    flex-wrap: nowrap;
  }
`;

export const TabButton = styled.button<{ $active: boolean }>`
  padding: 0.6rem 1rem;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 600;
  transition: all 0.2s ease;
  white-space: nowrap;
  cursor: pointer;

  background-color: ${({ $active }) => ($active ? 'var(--accent)' : 'transparent')};
  color: ${({ $active }) => ($active ? 'var(--bg-main)' : 'var(--text-primary)')};
  border: 1px solid ${({ $active }) => ($active ? 'var(--accent)' : 'var(--bg-surface-elevated)')};

  &:hover {
    opacity: 0.9;
  }

  @media (min-width: 768px) {
    font-size: 0.8rem;
    padding: 0.6rem 1.2rem;
  }
`;