import React, { createContext, useContext, useState, ReactNode } from 'react';

interface GameState {
  userNullifier: string | null;
  hasTicket: boolean;
  correctAnswers: number;
  totalQuestions: number;
  prizeWon: number;
}

interface GameContextType extends GameState {
  initUserSession: (nullifier: string) => void;
  setTicketStatus: (hasTicket: boolean) => void;
  updateQuizResults: (correct: number, total: number) => void;
  setPrize: (amount: number) => void;
  resetGame: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const initialState: GameState = {
  userNullifier: null,
  hasTicket: false,
  correctAnswers: 0,
  totalQuestions: 0,
  prizeWon: 0,
};

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(initialState);

  const initUserSession = (nullifier: string) => {
    console.log('🔐 Sesión iniciada para usuario:', nullifier);
    setState(prev => ({ ...prev, userNullifier: nullifier }));
  };

  const setTicketStatus = (hasTicket: boolean) => {
    setState(prev => ({ ...prev, hasTicket }));
  };

  const updateQuizResults = (correct: number, total: number) => {
    setState(prev => ({ 
      ...prev, 
      correctAnswers: correct,
      totalQuestions: total 
    }));
  };

  const setPrize = (amount: number) => {
    setState(prev => ({ ...prev, prizeWon: amount }));
  };

  const resetGame = () => {
    setState(initialState);
  };

  return (
    <GameContext.Provider
      value={{
        ...state,
        initUserSession,
        setTicketStatus,
        updateQuizResults,
        setPrize,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
