import { portfolioData } from '../../data/portfolioData';
import * as S from './styles';

export function Hero() {
  const { tag, title, subtitle, imageDescription, imageUrl } = portfolioData.hero;

  return (
    <S.HeroContainer>
      <S.Tag>{tag}</S.Tag>
      <S.Title>{title}</S.Title>
      <S.Subtitle>{subtitle}</S.Subtitle>

      <S.ImageWrapper>
        {imageUrl ? (
          <S.HeroImage src={imageUrl} alt={imageDescription} />
        ) : (
          <S.ImagePlaceholderText>{imageDescription}</S.ImagePlaceholderText>
        )}
      </S.ImageWrapper>
    </S.HeroContainer>
  );
}