import React from 'react';
import type { Mission, Badge } from '../types';
import { Page } from '../App';
import { CheckCircleIcon } from './icons/FeatureIcons';
import AcaiBowlIcon from './icons/AcaiBowlIcon';
import LocationPinIcon from './icons/LocationPinIcon';

interface MissionDetailsModalProps {
  mission: Mission;
  badge: Badge | undefined;
  isCompleted: boolean;
  weeklyProgress?: number;
  onClose: () => void;
  onNavigate: (page: Page) => void;
}

const MissionDetailsModal: React.FC<MissionDetailsModalProps> = ({ mission, badge, isCompleted, weeklyProgress = 0, onClose, onNavigate }) => {

  const getCallToAction = () => {
    let page: Page | null = null;
    let text: string = '';
    let icon: JSX.Element | null = null;

    switch (mission.id) {
        case 'missao_criador':
            page = Page.BUILDER;
            text = 'Montar meu Açaí';
            icon = <AcaiBowlIcon className="w-5 h-5 mr-2" />;
            break;
        case 'missao_checkin':
        case 'missao_frequencia_semanal':
            page = Page.CHECKIN;
            text = 'Fazer Check-in';
            icon = <LocationPinIcon className="w-5 h-5 mr-2" />;
            break;
        default:
            return (
                 <p className="text-sm text-center text-fuchsia-700 bg-fuchsia-100 p-3 rounded-lg">
                    Complete este desafio na nossa loja em Redenção!
                </p>
            );
    }
    
    const handleNavigate = () => {
        if(page) {
            onNavigate(page);
            onClose();
        }
    }

    return (
        <button
            onClick={handleNavigate}
            className="w-full mt-6 flex justify-center items-center bg-yellow-400 text-purple-900 font-bold py-3 px-4 rounded-lg hover:bg-yellow-500 transition-all duration-300 transform hover:scale-105"
        >
            {icon}
            {text}
        </button>
    );
  };

  return (
    <div 
        className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fade-in" 
        onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 max-w-md w-full text-center transform animate-slide-up" 
        onClick={e => e.stopPropagation()}
      >
        <div className="mx-auto w-24 h-24 flex items-center justify-center bg-fuchsia-100 rounded-full mb-4 p-4 border-4 border-white shadow-md">
            {badge?.icon}
        </div>
        <h3 className={`font-display text-3xl ${isCompleted ? 'text-green-600' : 'text-purple-800'}`}>{mission.title}</h3>
        {isCompleted && (
            <div className="flex items-center justify-center space-x-2 text-green-600 font-semibold mt-2">
                <CheckCircleIcon className="w-6 h-6"/>
                <span>Missão Concluída!</span>
            </div>
        )}
        <p className="text-gray-600 my-4">{mission.description}</p>

        {!isCompleted && mission.id === 'missao_frequencia_semanal' && (
            <div className="my-4">
                <p className="text-sm font-semibold text-fuchsia-800 mb-1">Seu Progresso:</p>
                <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-yellow-400 h-4 rounded-full" style={{ width: `${(weeklyProgress / 3) * 100}%` }}></div>
                </div>
                <p className="text-xs text-right mt-1 text-gray-500">{weeklyProgress} de 3 check-ins esta semana</p>
            </div>
        )}

        <div className="text-center font-bold text-yellow-500 bg-yellow-100/50 inline-block px-4 py-2 rounded-full">
            Recompensa: +{mission.points} Pontos
        </div>

        {isCompleted ? (
             <button
                onClick={onClose}
                className="mt-6 w-full bg-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors"
            >
                Fechar
            </button>
        ) : (
            getCallToAction()
        )}
      </div>
    </div>
  );
};

export default MissionDetailsModal;