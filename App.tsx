
import React, { useState } from 'react';
import Header from './components/Header';
import AcaiBuilder from './components/AcaiBuilder';
import MissionsDashboard from './components/MissionsDashboard';
import Profile from './components/Profile';
import RouletteWheel from './components/RouletteWheel';
import CheckIn from './components/CheckIn';
import { UserDataProvider } from './hooks/useUserData';

export enum Page {
  BUILDER = 'BUILDER',
  MISSIONS = 'MISSIONS',
  PROFILE = 'PROFILE',
  ROULETTE = 'ROULETTE',
  CHECKIN = 'CHECKIN',
}

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.BUILDER);

  const renderPage = () => {
    switch (currentPage) {
      case Page.MISSIONS:
        return <MissionsDashboard setCurrentPage={setCurrentPage} />;
      case Page.PROFILE:
        return <Profile />;
      case Page.ROULETTE:
        return <RouletteWheel />;
      case Page.CHECKIN:
        return <CheckIn />;
      case Page.BUILDER:
      default:
        return <AcaiBuilder />;
    }
  };

  return (
    <UserDataProvider>
      <div className="min-h-screen bg-fuchsia-50 text-gray-800">
        <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
          {renderPage()}
        </main>
        <footer className="text-center p-4 text-sm text-fuchsia-800/60">
          <p>&copy; 2024 Assai Arretado. Todos os direitos reservados.</p>
        </footer>
      </div>
    </UserDataProvider>
  );
};

export default App;