
import React from 'react';
import { Page } from '../App';
import AcaiBowlIcon from './icons/AcaiBowlIcon';
import MissionIcon from './icons/MissionIcon';
import ProfileIcon from './icons/ProfileIcon';
import RouletteIcon from './icons/RouletteIcon';
import LocationPinIcon from './icons/LocationPinIcon';
import Logo from './icons/Logo';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const navItems = [
    { page: Page.BUILDER, label: 'Montar meu Açaí', icon: <AcaiBowlIcon className="w-6 h-6" /> },
    { page: Page.CHECKIN, label: 'Check-in', icon: <LocationPinIcon className="w-6 h-6" /> },
    { page: Page.MISSIONS, label: 'Desafios', icon: <MissionIcon className="w-6 h-6" /> },
    { page: Page.ROULETTE, label: 'Roleta da Sorte', icon: <RouletteIcon className="w-6 h-6" /> },
    { page: Page.PROFILE, label: 'Meu Canto', icon: <ProfileIcon className="w-6 h-6" /> },
  ];

  return (
    <header className="bg-purple-700 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center py-2">
          <div className="flex items-center mb-4 sm:mb-0">
            <Logo className="h-14" />
          </div>
          <nav className="flex space-x-1 sm:space-x-2 bg-purple-800/50 p-1 rounded-full">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => setCurrentPage(item.page)}
                className={`flex items-center space-x-2 px-3 py-2 text-sm font-semibold rounded-full transition-all duration-300 ease-in-out transform hover:scale-105 ${
                  currentPage === item.page
                    ? 'bg-yellow-400 text-purple-900 shadow-md'
                    : 'text-white hover:bg-purple-600'
                }`}
              >
                {item.icon}
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;