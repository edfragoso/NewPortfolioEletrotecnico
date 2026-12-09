import { portfolioData } from '../../data/portfolioData';
import * as S from './styles';

export function Tabs() {
  return (
    <S.TabsContainer>
      {portfolioData.tabs.map((tab) => (
        <S.TabButton key={tab.id} $active={tab.active}>
          {tab.label}
        </S.TabButton>
      ))}
    </S.TabsContainer>
  );
}
