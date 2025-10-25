import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export type UserMode = 'resident' | 'visitor' | 'casual' | null;

interface ModeContextType {
  mode: UserMode;
  setMode: (mode: UserMode) => void;
  showWelcomeModal: boolean;
  setShowWelcomeModal: (show: boolean) => void;
}

const ModeContext = createContext<ModeContextType | undefined>(undefined);

export const useMode = () => {
  const context = useContext(ModeContext);
  if (context === undefined) {
    throw new Error('useMode must be used within a ModeProvider');
  }
  return context;
};

interface ModeProviderProps {
  children: ReactNode;
}

export const ModeProvider = ({ children }: ModeProviderProps) => {
  const [mode, setMode] = useState<UserMode>(null);
  const [showWelcomeModal, setShowWelcomeModal] = useState(true);

  const handleSetMode = (newMode: UserMode) => {
    setMode(newMode);
    setShowWelcomeModal(false);
    // Store in localStorage for persistence
    if (newMode) {
      localStorage.setItem('urbanIQ_mode', newMode);
    } else {
      localStorage.removeItem('urbanIQ_mode');
    }
  };

  // Load mode from localStorage on mount
  useState(() => {
    const savedMode = localStorage.getItem('urbanIQ_mode') as UserMode;
    if (savedMode) {
      setMode(savedMode);
      setShowWelcomeModal(false);
    }
  });

  return (
    <ModeContext.Provider value={{
      mode,
      setMode: handleSetMode,
      showWelcomeModal,
      setShowWelcomeModal
    }}>
      {children}
    </ModeContext.Provider>
  );
};
