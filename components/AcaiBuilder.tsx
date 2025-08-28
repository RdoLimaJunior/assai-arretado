
import React, { useState, useMemo } from 'react';
import { TOPPINGS } from '../constants';
import type { Topping } from '../types';
import { generateAcaiName } from '../services/geminiService';
import { useUserData } from '../hooks/useUserData';
import { MISSIONS } from '../constants';
import { SparklesIcon, QrCodeIcon } from './icons/FeatureIcons';

const AcaiBuilder: React.FC = () => {
  const [selectedToppings, setSelectedToppings] = useState<Set<string>>(new Set());
  const [acaiName, setAcaiName] = useState<string>('');
  const [isLoadingName, setIsLoadingName] = useState<boolean>(false);
  const [qrCodeValue, setQrCodeValue] = useState<string>('');
  const [showQRCode, setShowQRCode] = useState<boolean>(false);
  const [userName, setUserName] = useState<string>('');

  const { completeMission, completedMissions } = useUserData();

  const toggleTopping = (id: string) => {
    setSelectedToppings(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
     setAcaiName(''); // Reset name if toppings change
  };

  const handleGenerateName = async () => {
    if (selectedToppings.size === 0) return;
    setIsLoadingName(true);
    setAcaiName('');
    const selected = TOPPINGS.filter(t => selectedToppings.has(t.id)).map(t => t.name);
    try {
      const name = await generateAcaiName(selected);
      setAcaiName(name);
    } catch (error) {
      console.error("Failed to generate name:", error);
      setAcaiName("Açaí Super Saboroso");
    } finally {
      setIsLoadingName(false);
    }
  };

  const handleCreateAcai = () => {
    const mission = MISSIONS.find(m => m.id === 'missao_criador');
    if (mission && !completedMissions.has(mission.id)) {
        completeMission(mission);
    }

    const creationData = {
      user: userName || 'Cliente Arretado',
      acaiName: acaiName,
      toppings: Array.from(selectedToppings),
    };

    const jsonString = JSON.stringify(creationData);
    setQrCodeValue(jsonString);
    setShowQRCode(true);
  };
  
  const toppingsByCategory = useMemo(() => {
    return TOPPINGS.reduce((acc, topping) => {
      if (!acc[topping.category]) {
        acc[topping.category] = [];
      }
      acc[topping.category].push(topping);
      return acc;
    }, {} as Record<string, Topping[]>);
  }, []);

  const selectedToppingsDetails = useMemo(() => {
    return TOPPINGS.filter(t => selectedToppings.has(t.id));
  }, [selectedToppings]);

  return (
    <section className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl sm:text-4xl font-display text-purple-800">Bora montar seu Açaí, cabra!</h2>
        <p className="mt-2 text-lg text-fuchsia-700">Escolha os recheios, chame a IA pra batizar o bicho e peça no balcão!</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Coluna de Seleção de Toppings */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-lg border border-purple-100 space-y-6">
          <h3 className="text-2xl font-display text-purple-700 border-b-2 border-fuchsia-200 pb-2">Bote o que você gosta</h3>
          {Object.entries(toppingsByCategory).map(([category, toppings]) => (
            <div key={category}>
              <h4 className="font-bold text-lg text-fuchsia-800 mb-3">{category}</h4>
              <div className="flex flex-wrap gap-3">
                {toppings.map((topping) => (
                  <button
                    key={topping.id}
                    onClick={() => toggleTopping(topping.id)}
                    className={`flex items-center space-x-2 p-2 border-2 rounded-full transition-all duration-200 transform hover:-translate-y-1 ${
                      selectedToppings.has(topping.id)
                        ? 'bg-yellow-400 border-yellow-500 text-purple-900 font-semibold'
                        : 'bg-purple-50 border-purple-200 hover:border-purple-400'
                    }`}
                  >
                    {topping.icon}
                    <span className="text-sm">{topping.name}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Coluna de Finalização */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-purple-100 space-y-4 flex flex-col">
            <h3 className="text-2xl font-display text-purple-700">Sua Obra-Prima</h3>
            <div className="flex-grow bg-fuchsia-50/50 rounded-lg p-4 space-y-3 min-h-[150px]">
                <h4 className="font-semibold text-fuchsia-900">Ingredientes do Bicho:</h4>
                {selectedToppings.size > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {selectedToppingsDetails.map(t => (
                            <div key={t.id} className="flex items-center text-sm space-x-1 bg-white p-1.5 rounded-full border border-purple-200">
                                {t.icon}
                                <span>{t.name}</span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500 italic">Escolha ali os recheios, visse?</p>
                )}
            </div>

            <div className="space-y-2">
                <label htmlFor="userName" className="font-semibold text-fuchsia-900 text-sm">Qual seu nome, anjo?</label>
                <input
                    id="userName"
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Ex: Lampião"
                    className="w-full px-3 py-2 border border-purple-200 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 outline-none transition"
                />
            </div>
            
            <button
                onClick={handleGenerateName}
                disabled={selectedToppings.size === 0 || isLoadingName}
                className="w-full flex justify-center items-center space-x-2 bg-fuchsia-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-fuchsia-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
            >
                {isLoadingName ? (
                    <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Pense numa ideia...</span>
                    </>
                ) : (
                    <>
                        <SparklesIcon className="w-5 h-5"/>
                        <span>Batizar meu Açaí</span>
                    </>
                )}
            </button>
            
            {acaiName && (
                <div className="text-center bg-yellow-100 border-2 border-dashed border-yellow-300 p-3 rounded-lg">
                    <p className="text-sm text-yellow-800">O nome do seu xodó:</p>
                    <p className="font-display text-2xl text-purple-800">{acaiName}</p>
                </div>
            )}
            
            <button
                onClick={handleCreateAcai}
                disabled={!acaiName}
                className="w-full flex justify-center items-center space-x-2 mt-auto bg-yellow-400 text-purple-900 font-display text-xl py-3 px-4 rounded-lg hover:bg-yellow-500 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
            >
                <QrCodeIcon className="w-6 h-6" />
                <span>Tá pronto, chefe!</span>
            </button>
        </div>
      </div>

      {/* Modal do QR Code */}
      {showQRCode && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fade-in" onClick={() => setShowQRCode(false)}>
          <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 max-w-sm w-full text-center transform animate-slide-up" onClick={e => e.stopPropagation()}>
            <h3 className="font-display text-3xl text-purple-800">{acaiName}</h3>
            <p className="text-gray-600 mb-4">Mostre esse código no caixa pra galera aprontar seu pedido, visse?</p>
            <div className="p-4 bg-gray-100 rounded-lg inline-block">
                <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(qrCodeValue)}`}
                    alt="QR Code do Pedido"
                    className="w-48 h-48 sm:w-56 sm:h-56 mx-auto"
                />
            </div>
            <div className="mt-4 text-left">
                <p className="font-semibold text-fuchsia-900">Toppings:</p>
                <p className="text-sm text-gray-700">{selectedToppingsDetails.map(t => t.name).join(', ')}</p>
                {userName && <p className="mt-2 font-semibold text-fuchsia-900">Para: <span className="font-normal text-gray-700">{userName}</span></p>}
            </div>
            <button
              onClick={() => setShowQRCode(false)}
              className="mt-6 w-full bg-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default AcaiBuilder;
