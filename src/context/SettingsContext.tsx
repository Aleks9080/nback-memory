import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { GameSettings } from '../types';

interface SettingsContextValue {
  settings: GameSettings;
  updateSettings: (patch: Partial<GameSettings>) => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

const defaultSettings: GameSettings = {
  nBack: 2,
  intervalMs: 2000,
  trials: 20,
  soundOn: true,
  gridSize: 3,
};

function loadSettings(): GameSettings {
  try {
    const raw = localStorage.getItem('nback-settings');
    if (!raw) {
      return defaultSettings;
    }
    const parsed = JSON.parse(raw) as Partial<GameSettings>;
    return { ...defaultSettings, ...parsed };
  } catch {
    return defaultSettings;
  }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<GameSettings>(loadSettings);

  useEffect(() => {
    localStorage.setItem('nback-settings', JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (patch: Partial<GameSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings используется вне SettingsProvider');
  }
  return context;
}
