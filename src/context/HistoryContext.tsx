import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { SessionResult } from '../types';

interface HistoryContextValue {
  sessions: SessionResult[];
  addSession: (session: Omit<SessionResult, 'id' | 'date'>) => void;
  clearHistory: () => void;
}

const HistoryContext = createContext<HistoryContextValue | null>(null);

function loadHistory(): SessionResult[] {
  try {
    const raw = localStorage.getItem('nback-history');
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as SessionResult[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function HistoryProvider({ children }: { children: ReactNode }) {
  const [sessions, setSessions] = useState<SessionResult[]>(loadHistory);

  useEffect(() => {
    localStorage.setItem('nback-history', JSON.stringify(sessions));
  }, [sessions]);

  const addSession = (session: Omit<SessionResult, 'id' | 'date'>) => {
    const newSession: SessionResult = {
      ...session,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    };
    setSessions((prev) => [...prev, newSession]);
  };

  const clearHistory = () => {
    setSessions([]);
  };

  return (
    <HistoryContext.Provider value={{ sessions, addSession, clearHistory }}>
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const context = useContext(HistoryContext);
  if (!context) {
    throw new Error('useHistory используется вне HistoryProvider');
  }
  return context;
}
