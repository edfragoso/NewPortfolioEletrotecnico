
import { portfolioData } from '../../data/portfolioData';
import * as S from './styles';


export function Projects() {
  const { title, subtitle, items } = portfolioData.projects;

  return (
    <S.ProjectsContainer id="projetos">
      <S.Header>
        <S.Title>{title}</S.Title>
        <S.Subtitle>{subtitle}</S.Subtitle>
      </S.Header>

      <S.Grid>
        {items.map((project) => (
          <S.Card key={project.id}>
            <S.CardImage $imageUrl={project.imageUrl}>
              {!project.imageUrl && <span>Imagem do projeto</span>}
            </S.CardImage>
            <S.CardBody>
              <S.CardTitle>{project.title}</S.CardTitle>
              <S.CardDescription>{project.description}</S.CardDescription>
              <S.TagsRow>
                {project.tags.map((tag) => (
                  <S.Tag key={tag}>{tag}</S.Tag>
                ))}
              </S.TagsRow>
            </S.CardBody>
          </S.Card>
        ))}
      </S.Grid>
    </S.ProjectsContainer>
  );
}