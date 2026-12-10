import { portfolioData } from '../../data/portfolioData';
import * as S from './styles';

interface TabsProps {
  activeTab: string;
  onChangeTab: (tabId: string) => void;
}

export function Tabs({ activeTab, onChangeTab }: TabsProps) {
  return (
    <S.TabsContainer>
      {portfolioData.tabs.map((tab) => (
        <S.TabButton
          key={tab.id}
          $active={activeTab === tab.id}
          onClick={() => onChangeTab(tab.id)}
        >
          {tab.label}
        </S.TabButton>
      ))}
    </S.TabsContainer>
  );
}