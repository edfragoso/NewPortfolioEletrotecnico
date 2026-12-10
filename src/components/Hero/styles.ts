import styled from 'styled-components';

export const HeroContainer = styled.section`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  @media (min-width: 768px) {
    padding: 2.5rem;
    gap: 1rem;
  }
`;

export const Tag = styled.span`
  color: var(--accent);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;

  @media (min-width: 768px) {
    font-size: 0.75rem;
  }
`;

export const Title = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--text-primary);

  @media (min-width: 768px) {
    font-size: 2rem;
  }

  @media (min-width: 1024px) {
    font-size: 2.4rem;
  }
`;

export const Subtitle = styled.p`
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.5;

  @media (min-width: 768px) {
    font-size: 1rem;
  }
`;

export const ImageWrapper = styled.div`
  width: 100%;
  aspect-ratio: 4 / 3;
  background-color: var(--bg-surface-elevated);
  border-radius: 12px;
  margin-top: 1rem;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.05);

  @media (min-width: 768px) {
    aspect-ratio: 16 / 10;
  }
`;

export const HeroImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

export const ImagePlaceholderText = styled.span`
  color: var(--text-secondary);
  font-size: 0.85rem;
  text-align: center;
  padding: 2rem;
`;