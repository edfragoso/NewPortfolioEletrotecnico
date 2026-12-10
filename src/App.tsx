
// src/App.tsx
import { useState } from 'react';
import styled from 'styled-components';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Tabs } from './components/Tabs';
import { Specialties } from './components/especialidades';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';

const AppContainer = styled.div`
  max-width: 100%;
  margin: 0 auto;
  min-height: 100vh;
  background-color: var(--bg-main);
  display: flex;
  flex-direction: column;

  @media (min-width: 768px) {
    max-width: 800px;
    box-shadow: 0 0 40px rgba(0, 0, 0, 0.5);
  }

  @media (min-width: 1024px) {
    max-width: 960px;
  }

  @media (min-width: 1280px) {
    max-width: 1100px;
  }
`;

const MainContent = styled.main`
  flex: 1;
  animation: fadeIn 0.3s ease;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(4px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

export default function App() {
  const [activeTab, setActiveTab] = useState('trajetoria');

  return (
    <AppContainer>
      <Header onNavigate={setActiveTab} />
      <MainContent>
        <Hero />
        <Tabs activeTab={activeTab} onChangeTab={setActiveTab} />

        {activeTab === 'trajetoria' && (
          <>
            <Specialties />
            <Experience />
          </>
        )}

        {activeTab === 'projetos' && <Projects />}
      </MainContent>
    </AppContainer>
  );
}