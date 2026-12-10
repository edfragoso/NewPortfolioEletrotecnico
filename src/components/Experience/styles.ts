import styled from 'styled-components';

export const ExperienceContainer = styled.section`
  background-color: var(--bg-surface);
  padding: 1.5rem;
  border-radius: 0 0 12px 12px;
  border-top: 1px solid var(--bg-surface-elevated);

  @media (min-width: 768px) {
    padding: 2.5rem;
  }
`;

export const Title = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;

  @media (min-width: 768px) {
    font-size: 1.15rem;
  }
`;

export const Years = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 0.5rem;

  @media (min-width: 768px) {
    font-size: 2.5rem;
  }
`;

export const Description = styled.p`
  font-size: 0.9rem;
  color: var(--text-secondary);

  @media (min-width: 768px) {
    font-size: 0.95rem;
  }
`;