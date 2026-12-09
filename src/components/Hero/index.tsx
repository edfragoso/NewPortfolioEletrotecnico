import { portfolioData } from '../../data/portfolioData';
import * as S from './styles';

export function Hero() {
  const { tag, title, subtitle, imageDescription, imageUrl } = portfolioData.hero;

  return (
    <S.HeroContainer>
      <Tag>{tag}</Tag>
      <S.Title>{title}</S.Title>
      <S.Subtitle>{subtitle}</S.Subtitle>
      
      <S.ImagePlaceholder $hasImage={!!imageUrl}>
        {!imageUrl && <span>{imageDescription}</span>}
      </S.ImagePlaceholder>
    </S.HeroContainer>
  );
}