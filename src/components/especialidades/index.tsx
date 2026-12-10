import { Zap, Settings, Workflow, Activity } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import * as S from './styles';

const iconMap: Record<string, React.ElementType> = {
  Zap: Zap,
  Settings: Settings,
  Workflow: Workflow,
  Activity: Activity,
};

export function Specialties() {
  const { title, items } = portfolioData.specialties;

  return (
    <S.SpecialtiesContainer id="especialidades">
      <S.SectionTitle>{title}</S.SectionTitle>
      <S.Grid>
        {items.map((item) => {
          const IconComponent = iconMap[item.icon];
          return (
            <S.Card key={item.id}>
              <S.IconWrapper>
                <IconComponent size={20} />
              </S.IconWrapper>
              <S.CardTitle>{item.title}</S.CardTitle>
            </S.Card>
          );
        })}
      </S.Grid>
    </S.SpecialtiesContainer>
  );
}
