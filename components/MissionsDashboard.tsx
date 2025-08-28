import React, { useState } from 'react';
import { MISSIONS, BADGES } from '../constants';
import { useUserData } from '../hooks/useUserData';
import { CheckCircleIcon } from './icons/FeatureIcons';
import MissionDetailsModal from './MissionDetailsModal';
import type { Mission } from '../types';
import { Page } from '../App';

interface MissionsDashboardProps {
  setCurrentPage: (page: Page) => void;
}

const MissionsDashboard: React.FC<MissionsDashboardProps> = ({ setCurrentPage }) => {
  const { completedMissions, weeklyCheckInCount } = useUserData();
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);

  const handleMissionClick = (mission: Mission) => {
    setSelectedMission(mission);
  };

  const handleCloseModal = () => {
    setSelectedMission(null);
  };
  
  const selectedBadge = selectedMission ? BADGES.find(b => b.id === selectedMission.badgeId) : undefined;
  const isSelectedCompleted = selectedMission ? completedMissions.has(selectedMission.id) : false;

  return (
    <section className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl sm:text-4xl font-display text-purple-800">Suas Missões Arretadas</h2>
        <p className="mt-2 text-lg text-fuchsia-700">Complete os desafios para ganhar pontos e badges exclusivos!</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MISSIONS.map((mission) => {
          const isCompleted = completedMissions.has(mission.id);
          const badge = BADGES.find(b => b.id === mission.badgeId);

          return (
            <button
              key={mission.id}
              onClick={() => handleMissionClick(mission)}
              className={`bg-white rounded-2xl shadow-lg border p-6 transition-all duration-300 transform text-left w-full flex flex-col ${
                isCompleted
                  ? 'border-green-300 bg-green-50/50'
                  : 'border-purple-200 hover:-translate-y-2 animate-pulse-glow focus:outline-none focus:ring-2 focus:ring-yellow-400'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="w-20 h-20 flex items-center justify-center bg-fuchsia-100 rounded-full mr-4 p-2 shrink-0">
                  {badge?.icon}
                </div>
                {isCompleted && (
                  <div className="flex items-center space-x-1 text-green-600 bg-green-100 px-2 py-1 rounded-full text-xs font-bold">
                    <CheckCircleIcon className="w-4 h-4" />
                    <span>CONCLUÍDA</span>
                  </div>
                )}
              </div>
              <h3 className="text-xl font-display text-purple-800 mt-4">{mission.title}</h3>
              <p className="text-gray-600 text-sm mt-2 mb-4 flex-grow">{mission.description}</p>
              
              {mission.id === 'missao_frequencia_semanal' && !isCompleted && (
                <div className="mb-4">
                  <div className="flex justify-between text-xs font-semibold text-fuchsia-800 mb-1">
                    <span>Progresso</span>
                    <span>{weeklyCheckInCount} / 3</span>
                  </div>
                  <div className="w-full bg-fuchsia-100 rounded-full h-2.5">
                    <div className="bg-yellow-400 h-2.5 rounded-full" style={{ width: `${(weeklyCheckInCount / 3) * 100}%` }}></div>
                  </div>
                </div>
              )}

              <div className="mt-auto text-right">
                <div className="font-bold text-yellow-500 bg-yellow-100/50 inline-block px-3 py-1 rounded-full">
                  +{mission.points} Pontos
                </div>
              </div>
            </button>
          );
        })}
      </div>
      {selectedMission && (
        <MissionDetailsModal 
            mission={selectedMission}
            badge={selectedBadge}
            isCompleted={isSelectedCompleted}
            weeklyProgress={weeklyCheckInCount}
            onClose={handleCloseModal}
            onNavigate={setCurrentPage}
        />
      )}
    </section>
  );
};

export default MissionsDashboard;