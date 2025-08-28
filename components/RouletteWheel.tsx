
import React, { useState } from 'react';
import { PRIZES } from '../constants';
import { useUserData } from '../hooks/useUserData';
import type { Prize } from '../types';

const RouletteWheel: React.FC = () => {
    const { spinsAvailable, useSpin, addPoints } = useUserData();
    const [isSpinning, setIsSpinning] = useState(false);
    const [rotation, setRotation] = useState(0);
    const [result, setResult] = useState<Prize | null>(null);
    const [showPrizeModal, setShowPrizeModal] = useState(false);
    const [prizeClaimed, setPrizeClaimed] = useState(false);
    const [claimedCode, setClaimedCode] = useState<string | null>(null);
    
    const segmentAngle = 360 / PRIZES.length;

    const handleSpin = () => {
        if (spinsAvailable <= 0 || isSpinning) return;

        useSpin();
        setIsSpinning(true);
        setResult(null);
        setPrizeClaimed(false);
        setClaimedCode(null);

        const randomSegment = Math.floor(Math.random() * PRIZES.length);
        const prize = PRIZES[randomSegment];
        
        const stopAngle = (360 * 5) + (360 - (randomSegment * segmentAngle) - (segmentAngle / 2));
        
        setRotation(prev => prev + stopAngle);

        setTimeout(() => {
            setIsSpinning(false);
            setResult(prize);
            setShowPrizeModal(true);
        }, 5000); // Corresponds to the animation duration
    };
    
    const handleClaimPrize = () => {
        if (!result) return;
        
        if (result.id === 'POINTS_50') {
            addPoints(50);
        }
        
        if (result.id === 'DISCOUNT_10' || result.id === 'FREE_TOPPING' || result.text === 'Bebida Grátis') {
            const code = `ARRETADO-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
            setClaimedCode(code);
        }

        setPrizeClaimed(true);
    };

    const closeModal = () => {
        setShowPrizeModal(false);
        // Reset state for the next spin
        setTimeout(() => {
            setPrizeClaimed(false);
            setResult(null);
            setClaimedCode(null);
        }, 300); // Delay to allow fade-out animation
    };

    const getPrizeModalContent = () => {
        if (!result) return null;
        
        // Case: "Tente de Novo" - No claim confirmation needed
        if (result.text === 'Tente de Novo') {
            return (
                <>
                    <h3 className="font-display text-3xl text-gray-700">Que pena!</h3>
                    <p className="mt-2 text-gray-600">Mais sorte da próxima vez. Continue completando missões para ganhar mais giros!</p>
                    <button onClick={closeModal} className="mt-6 w-full bg-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors">
                        Fechar
                    </button>
                </>
            );
        }

        // Case: Prize won, but not yet claimed
        if (!prizeClaimed) {
             return (
                <>
                    <h3 className="font-display text-3xl text-purple-800">Parabéns!</h3>
                    <p className="mt-2 text-gray-600">Você ganhou: <span className="font-bold">{result.text}</span></p>
                    <p className="mt-4 text-gray-800">Você quer resgatar seu prêmio?</p>
                    <div className="mt-6 flex space-x-4">
                        <button onClick={closeModal} className="w-full bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">
                            Mais Tarde
                        </button>
                        <button onClick={handleClaimPrize} className="w-full bg-yellow-400 text-purple-900 font-bold py-2 px-4 rounded-lg hover:bg-yellow-500 transition-colors">
                            Resgatar Prêmio
                        </button>
                    </div>
                </>
            );
        }

        // Case: Prize has been claimed
        return (
            <>
                <h3 className="font-display text-3xl text-green-600">Prêmio Resgatado!</h3>
                 <div className="my-4 p-4 bg-yellow-100 border-2 border-dashed border-yellow-400 rounded-lg">
                    <p className="font-display text-4xl text-purple-900">{result.text}</p>
                </div>
                {claimedCode && (
                     <div>
                        <p className="text-sm text-gray-500">Apresente o código abaixo no caixa:</p>
                        <p className="font-mono text-lg p-2 bg-gray-200 rounded-md inline-block mt-1">
                            {claimedCode}
                        </p>
                    </div>
                )}
                 {result.id === 'POINTS_50' && (
                     <p className="text-gray-600">Os 50 pontos foram adicionados ao seu perfil!</p>
                 )}
                 <button onClick={closeModal} className="mt-6 w-full bg-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors">
                    Fechar
                </button>
            </>
        )
    }
    
    const conicGradient = PRIZES.map((prize, i) => `${prize.color} ${i * segmentAngle}deg ${(i + 1) * segmentAngle}deg`).join(', ');

    return (
        <section className="space-y-8 flex flex-col items-center">
            <div className="text-center">
                <h2 className="text-3xl sm:text-4xl font-display text-purple-800">Roleta de Prêmios Arretada!</h2>
                <p className="mt-2 text-lg text-fuchsia-700">Gire a roleta e ganhe prêmios incríveis!</p>
                <p className="mt-4 font-bold text-xl text-purple-700">
                    Giros disponíveis: <span className="text-yellow-500">{spinsAvailable}</span>
                </p>
            </div>

            <div className="relative w-80 h-80 sm:w-96 sm:h-96 flex items-center justify-center">
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10" style={{ filter: 'drop-shadow(0 4px 3px rgba(0,0,0,0.3))' }}>
                    <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[25px] border-t-yellow-400"></div>
                </div>

                <div 
                    className="relative w-full h-full rounded-full border-8 border-purple-700 shadow-2xl transition-transform duration-[5000ms] ease-out"
                    style={{
                        transform: `rotate(${rotation}deg)`,
                        background: `conic-gradient(${conicGradient})`,
                    }}
                >
                    <ul className="w-full h-full">
                        {PRIZES.map((prize, i) => (
                            <li 
                                key={i}
                                className="absolute w-1/2 h-1/2 origin-bottom-right flex items-center justify-center"
                                style={{
                                    transform: `rotate(${segmentAngle * i + segmentAngle / 2}deg)`,
                                }}
                            >
                                <span 
                                    className="block font-display text-sm sm:text-base -rotate-90 translate-y-[-100%]"
                                    style={{ color: prize.text === 'Tente de Novo' ? '#333' : '#fff', textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}
                                >
                                    {prize.text}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                <button 
                    onClick={handleSpin}
                    disabled={spinsAvailable <= 0 || isSpinning}
                    className="absolute w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full border-4 border-purple-800 flex items-center justify-center text-purple-800 font-display text-xl sm:text-2xl z-10 transform transition hover:scale-110 disabled:scale-100 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                    Girar!
                </button>
            </div>

            {showPrizeModal && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fade-in" onClick={closeModal}>
                    <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 max-w-sm w-full text-center transform animate-slide-up" onClick={e => e.stopPropagation()}>
                        {getPrizeModalContent()}
                    </div>
                </div>
            )}
        </section>
    );
};

export default RouletteWheel;
