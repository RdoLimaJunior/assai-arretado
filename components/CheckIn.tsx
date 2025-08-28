
import React, { useState, useRef, useEffect } from 'react';
import { useUserData } from '../hooks/useUserData';
import { CheckCircleIcon } from './icons/FeatureIcons';
import { QrCodeIcon } from './icons/FeatureIcons';

// Since jsQR is loaded from a script tag, we need to declare it for TypeScript
declare const jsQR: any;

const VALID_QR_CODE_DATA = 'ACAI_ARRETADO_CHECKIN_V1';

const CheckIn: React.FC = () => {
  const { recordCheckIn, completedMissions } = useUserData();
  const [view, setView] = useState<'initial' | 'scanning' | 'success' | 'error'>('initial');
  const [errorMessage, setErrorMessage] = useState('');
  const [lastCompletedMission, setLastCompletedMission] = useState(false);
  const [isProcessingImage, setIsProcessingImage] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const checkInMission = !completedMissions.has('missao_checkin');

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  const handleScan = () => {
    if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      
      canvas.height = video.videoHeight;
      canvas.width = video.videoWidth;
      
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: "dontInvert",
        });

        if (code) {
          if (code.data === VALID_QR_CODE_DATA) {
            stopCamera();
            setLastCompletedMission(checkInMission);
            recordCheckIn();
            setView('success');
          } else {
             // Maybe show a toast for invalid code, but for now we just keep scanning
          }
        }
      }
    }
    if (streamRef.current) {
        requestAnimationFrame(handleScan);
    }
  };

  const startScanning = async () => {
    setView('scanning');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute("playsinline", "true"); // Required for iOS
        videoRef.current.play();
        requestAnimationFrame(handleScan);
      }
    } catch (err) {
      console.error("Camera Error:", err);
      setErrorMessage('Não foi possível acessar a câmera. Verifique as permissões no seu navegador.');
      setView('error');
    }
  };
  
  const handleHandheldClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsProcessingImage(true);
    setView('initial'); // Show spinner within the initial view container

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setErrorMessage('Não foi possível processar a imagem.');
          setView('error');
          setIsProcessingImage(false);
          return;
        }
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        if (code && code.data === VALID_QR_CODE_DATA) {
          setLastCompletedMission(checkInMission);
          recordCheckIn();
          setView('success');
        } else {
          setErrorMessage('Nenhum QR Code válido foi encontrado na imagem.');
          setView('error');
        }
        setIsProcessingImage(false);
      };
      img.onerror = () => {
        setErrorMessage('O arquivo selecionado não é uma imagem válida.');
        setView('error');
        setIsProcessingImage(false);
      };
      img.src = e.target?.result as string;
    };
    reader.onerror = () => {
      setErrorMessage('Ocorreu um erro ao ler o arquivo.');
      setView('error');
      setIsProcessingImage(false);
    };
    reader.readAsDataURL(file);

    // Reset file input to allow selecting the same file again
    if (event.target) {
      event.target.value = '';
    }
  };

  useEffect(() => {
    // Cleanup function to stop the camera when the component unmounts or view changes
    return () => {
      stopCamera();
    };
  }, []);

  const renderInitial = () => (
    <>
      <div className="mx-auto w-24 h-24 flex items-center justify-center bg-fuchsia-100 rounded-full mb-6">
        <QrCodeIcon className="w-12 h-12 text-fuchsia-600" />
      </div>
      <h2 className="text-3xl sm:text-4xl font-display text-purple-800">Check-in por QR Code</h2>
      <p className="mt-2 text-lg text-fuchsia-700 max-w-md mx-auto">
        Aponte a câmera para o código no balcão da nossa loja na <span className="font-bold">Rua Teresa Cristina, Redenção</span> para registrar sua visita!
      </p>
      <div className="mt-8 animate-slide-up">
        <button
          onClick={startScanning}
          className="w-full max-w-xs mx-auto bg-yellow-400 text-purple-900 font-display text-xl py-4 px-6 rounded-lg hover:bg-yellow-500 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Escanear com Câmera
        </button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/*"
        />
        <button
          onClick={handleHandheldClick}
          className="mt-4 text-sm text-purple-600 hover:text-purple-800 hover:underline"
        >
          Ou use uma imagem da galeria (modo handheld)
        </button>
      </div>
    </>
  );
  
  const renderScanning = () => (
    <div className="w-full flex flex-col items-center">
        <h2 className="text-2xl font-display text-purple-800 mb-4">Alinhe o QR Code</h2>
        <div className="relative w-full max-w-sm h-64 bg-gray-900 rounded-lg overflow-hidden shadow-inner">
            <video ref={videoRef} className="w-full h-full object-cover"></video>
            <div className="absolute inset-0 border-8 border-white/50 rounded-lg" style={{ clipPath: 'polygon(0% 0%, 0% 100%, 25% 100%, 25% 25%, 75% 25%, 75% 75%, 25% 75%, 25% 100%, 100% 100%, 100% 0%)' }}></div>
            <canvas ref={canvasRef} className="hidden"></canvas>
        </div>
        <button
            onClick={() => { stopCamera(); setView('initial'); }}
            className="mt-6 bg-gray-200 text-gray-800 font-bold py-2 px-6 rounded-lg hover:bg-gray-300 transition-colors"
        >
            Cancelar
        </button>
    </div>
  );
  
  const renderSuccess = () => (
     <div className="bg-green-100 border-2 border-dashed border-green-300 p-6 rounded-lg text-green-800 animate-fade-in">
        <CheckCircleIcon className="w-16 h-16 mx-auto mb-4" />
        <h3 className="text-2xl font-display">Check-in Realizado!</h3>
        <p>Obrigado pela visita, volte sempre!</p>
        {lastCompletedMission && <p className="text-sm mt-2">Você completou a missão "Visita Arretada" e ganhou recompensas!</p>}
         <button
            onClick={() => setView('initial')}
            className="mt-6 bg-green-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-700 transition-colors"
        >
            OK
        </button>
    </div>
  );
  
  const renderError = () => (
    <div className="bg-red-100 border-2 border-dashed border-red-300 p-6 rounded-lg text-red-800 animate-fade-in">
        <h3 className="text-2xl font-display">Opa, deu erro!</h3>
        <p>{errorMessage}</p>
         <button
            onClick={() => setView('initial')}
            className="mt-6 bg-red-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-red-600 transition-colors"
        >
            Tentar Novamente
        </button>
    </div>
  );

  const renderContent = () => {
    if (view === 'initial' && isProcessingImage) {
      return (
        <div className="flex flex-col items-center justify-center animate-fade-in">
          <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
          <p className="mt-4 text-lg text-purple-700">Analisando imagem...</p>
        </div>
      );
    }

    switch (view) {
        case 'scanning': return renderScanning();
        case 'success': return renderSuccess();
        case 'error': return renderError();
        case 'initial':
        default:
            return renderInitial();
    }
  }

  return (
    <section className="flex flex-col items-center justify-center text-center space-y-8 py-10">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-2xl w-full border border-purple-100 min-h-[30rem] flex flex-col justify-center items-center">
        {renderContent()}
      </div>
    </section>
  );
};

export default CheckIn;
