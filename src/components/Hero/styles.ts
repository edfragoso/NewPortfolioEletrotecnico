import styled from 'styled-components';

export const HeroContainer = styled.section`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const Tag = styled.span`
  color: var(--accent);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
`;

export const Title = styled.h2`
  font-size: 1.8rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--text-primary);

  @media (min-width: 768px) {
    font-size: 2.2rem;
  }
`;

export const Subtitle = styled.p`
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.5;
`;

export const ImagePlaceholder = styled.div<{ $hasImage: boolean }>`
  width: 100%;
  aspect-ratio: 16 / 10;
  background-color: var(--bg-surface-elevated);
  border-radius: 12px;
  margin-top: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem;
  color: var(--text-secondary);
  font-size: 0.9rem;
  border: 1px solid rgba(255, 255, 255, 0.05);
  
  background-image: ${({ $hasImage }) => $hasImage ? 'url(/path-to-image.jpg)' : 'none'};
  background-size: cover;
  background-position: center;
`;