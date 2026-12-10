import styled from 'styled-components';

export const SpecialtiesContainer = styled.section`
  background-color: var(--bg-surface);
  padding: 1.5rem;
  border-radius: 12px 12px 0 0;

  @media (min-width: 768px) {
    padding: 2.5rem;
  }
`;

export const SectionTitle = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 1.25rem;
  color: var(--text-primary);

  @media (min-width: 768px) {
    font-size: 1.15rem;
    margin-bottom: 1.5rem;
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;

  @media (min-width: 600px) {
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const Card = styled.div`
  background-color: var(--bg-surface-elevated);
  padding: 1rem;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-2px);
  }

  @media (min-width: 768px) {
    padding: 1.2rem;
    gap: 0.8rem;
  }
`;

export const IconWrapper = styled.div`
  color: var(--accent);
  display: flex;
  align-items: center;
`;

export const CardTitle = styled.span`
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-primary);

  @media (min-width: 768px) {
    font-size: 0.95rem;
  }
`;