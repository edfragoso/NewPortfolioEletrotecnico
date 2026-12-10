import { portfolioData } from '../../data/portfolioData';
import * as S from './styles';

export function Experience() {
  const { title, years, description } = portfolioData.experience;

  return (
    <S.ExperienceContainer id="experiencia">
      <S.Title>{title}</S.Title>
      <S.Years>{years}</S.Years>
      <S.Description>{description}</S.Description>
    </S.ExperienceContainer>
  );
}
