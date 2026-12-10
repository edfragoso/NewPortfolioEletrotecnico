import styled from 'styled-components';

export const ProjectsContainer = styled.section`
  background-color: var(--bg-surface);
  padding: 1.5rem;
  border-radius: 12px;
  margin: 0 1.5rem 2rem;

  @media (min-width: 768px) {
    padding: 2.5rem;
    margin: 0 2.5rem 2rem;
  }
`;

export const Header = styled.div`
  margin-bottom: 1.5rem;
`;

export const Title = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.25rem;

  @media (min-width: 768px) {
    font-size: 1.15rem;
  }
`;

export const Subtitle = styled.p`
  font-size: 0.85rem;
  color: var(--text-secondary);

  @media (min-width: 768px) {
    font-size: 0.9rem;
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;

  @media (min-width: 600px) {
    grid-template-columns: 1fr 1fr;
  }
`;

export const Card = styled.article`
  background-color: var(--bg-surface-elevated);
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-2px);
  }
`;

export const CardImage = styled.div<{ $imageUrl?: string }>`
  width: 100%;
  aspect-ratio: 16 / 9;
  background-color: var(--bg-main);
  background-image: ${({ $imageUrl }) => ($imageUrl ? `url(${$imageUrl})` : 'none')};
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  font-size: 0.75rem;
  text-align: center;
  padding: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
`;

export const CardBody = styled.div`
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const CardTitle = styled.h4`
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--text-primary);
`;

export const CardDescription = styled.p`
  font-size: 0.8rem;
  color: var(--text-secondary);
  line-height: 1.5;
`;

export const TagsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.5rem;
`;

export const Tag = styled.span`
  font-size: 0.65rem;
  font-weight: 600;
  color: var(--accent);
  background-color: rgba(23, 185, 157, 0.1);
  border: 1px solid rgba(23, 185, 157, 0.3);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;