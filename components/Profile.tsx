import React from 'react';
import { BADGES, MISSIONS } from '../constants';
import { useUserData } from '../hooks/useUserData';

const Profile: React.FC = () => {
  const { points, completedMissions } = useUserData();

  const earnedBadges = BADGES.filter(badge => 
    MISSIONS.some(mission => mission.badgeId === badge.id && completedMissions.has(mission.id))
  );

  return (
    <section className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl sm:text-4xl font-display text-purple-800">Seu Perfil Arretado</h2>
        <p className="mt-2 text-lg text-fuchsia-700">Veja seu progresso e suas conquistas!</p>
      </div>
      
      <div className="bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white max-w-md mx-auto rounded-2xl shadow-2xl p-8 text-center">
        <h3 className="text-xl font-semibold uppercase tracking-widest text-yellow-300">Sua Pontuação</h3>
        <p className="font-display text-7xl my-2">{points}</p>
        <p className="text-purple-200">Continue completando missões para ganhar mais!</p>
      </div>
      
      <div className="max-w-4xl mx-auto">
        <h3 className="text-2xl font-display text-purple-700 text-center mb-6">Seus Badges</h3>
        {earnedBadges.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {earnedBadges.map(badge => (
              <div key={badge.id} className="bg-white p-4 rounded-xl shadow-lg text-center border border-yellow-300 transform transition hover:scale-105">
                <div className="w-24 h-24 mx-auto flex items-center justify-center bg-yellow-100 rounded-full p-4">
                  {badge.icon}
                </div>
                <h4 className="font-display text-lg text-purple-800 mt-3">{badge.name}</h4>
                <p className="text-xs text-gray-500 mt-1">{badge.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center border border-purple-100">
            <p className="text-gray-600">Você ainda não ganhou nenhum badge. Vá para a aba 'Missões' e comece sua jornada!</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Profile;
