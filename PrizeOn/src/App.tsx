import React, { useState, useEffect } from 'react';
import { MiniKit } from '@worldcoin/minikit-js';
import { MiniKitProvider } from './providers/MiniKitProvider';
import { GameProvider } from './context/GameContext';
import ErrorBoundary from './components/ErrorBoundary';
import Home from './components/Home';
import ContestList from './components/ContestList';
import FilterQuestion from './components/FilterQuestion';
import Quiz from './components/Quiz';
import Results from './components/Results';
import { Contest } from './types';
import './styles/App.css';

type Screen = 'home' | 'contests' | 'filter' | 'quiz' | 'results';

function AppContent() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedContest, setSelectedContest] = useState<Contest | null>(null);
  const [isWorldAppEnv, setIsWorldAppEnv] = useState<boolean | null>(null);

  // 🔧 MODO DE DESARROLLO
  const isDevelopmentMode = import.meta.env.VITE_DEV_MODE === 'true';

  useEffect(() => {
    const checkEnvironment = () => {
      setTimeout(() => {
        // 🔧 Si estamos en modo desarrollo, bypass la verificación
        if (isDevelopmentMode) {
          console.log('🛠️ MODO DESARROLLO: Verificación de World App desactivada');
          setIsWorldAppEnv(true);
          return;
        }

        // Verificación normal en producción
        if (MiniKit.isInstalled()) {
          console.log('✅ Ejecutando dentro de World App');
          setIsWorldAppEnv(true);
        } else {
          console.warn('⚠️ No se detectó World App');
          setIsWorldAppEnv(false);
        }
      }, 500);
    };

    checkEnvironment();
  }, [isDevelopmentMode]);

  if (isWorldAppEnv === null) {
    return (
      <div className="loading-container">
        <div className="spinner-large"></div>
        <p>Cargando PrizeOn...</p>
      </div>
    );
  }

  if (!isWorldAppEnv) {
    return (
      <div className="not-world-app-container">
        <div className="not-world-app-content">
          <h1>🌍 PrizeOn</h1>
          <div className="warning-box">
            <span className="warning-icon">⚠️</span>
            <p>Esta aplicación solo funciona dentro de <strong>World App</strong>.</p>
          </div>
          <p className="help-text">Para usar PrizeOn:</p>
          <ol className="help-steps">
            <li>Abre tu <strong>World App</strong></li>
            <li>Ve a la sección de <strong>Mini Apps</strong></li>
            <li>Busca y abre <strong>PrizeOn</strong></li>
          </ol>
        </div>
      </div>
    );
  }

  const handleVerified = () => {
    setCurrentScreen('contests');
  };

  const handleContestSelect = (contest: Contest) => {
    setSelectedContest(contest);
    setCurrentScreen('filter');
  };

  const handleStartQuiz = () => {
    setCurrentScreen('quiz');
  };

  const handleQuizComplete = () => {
    setCurrentScreen('results');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    setSelectedContest(null);
  };

  return (
    <div className="app">
      <ErrorBoundary>
        {/* 🛠️ Banner de modo desarrollo */}
        {isDevelopmentMode && (
          <div className="dev-mode-banner">
            🛠️ MODO DESARROLLO - La verificación de World App está desactivada
          </div>
        )}

        {currentScreen === 'home' && <Home onVerified={handleVerified} />}
        {currentScreen === 'contests' && <ContestList onSelectContest={handleContestSelect} />}
        {currentScreen === 'filter' && selectedContest && (
          <FilterQuestion contest={selectedContest} onContinue={handleStartQuiz} />
        )}
        {currentScreen === 'quiz' && selectedContest && (
          <Quiz contest={selectedContest} onComplete={handleQuizComplete} />
        )}
        {currentScreen === 'results' && <Results onBackToHome={handleBackToHome} />}
      </ErrorBoundary>
    </div>
  );
}

function App() {
  return (
    <MiniKitProvider>
      <GameProvider>
        <AppContent />
      </GameProvider>
    </MiniKitProvider>
  );
}

export default App;
