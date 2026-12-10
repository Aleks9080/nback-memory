import { useEffect, useRef, useState } from 'react';
import { generateSequence } from '../lib/generateSequence';
import { scoreSession } from '../lib/scoring';
import type { ScoreResult } from '../lib/scoring';
import { playBeep, unlockAudio } from '../lib/sound';
import type { GameSettings } from '../types';

export type SessionStatus = 'idle' | 'running' | 'finished';

export function useNBackSession(settings: GameSettings) {
  const [status, setStatus] = useState<SessionStatus>('idle');
  const [sequence, setSequence] = useState<number[]>([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [activePosition, setActivePosition] = useState<number | null>(null);
  const [responses, setResponses] = useState<boolean[]>([]);
  const [result, setResult] = useState<ScoreResult | null>(null);

  const sequenceRef = useRef<number[]>([]);
  const responsesRef = useRef<boolean[]>([]);

  const finishSession = () => {
    const finalResult = scoreSession(
      sequenceRef.current,
      responsesRef.current,
      settings.nBack,
    );
    setResult(finalResult);
    setStatus('finished');
    setActivePosition(null);
  };

  useEffect(() => {
    if (status !== 'running' || currentIndex < 0 || currentIndex >= sequence.length) {
      return;
    }

    setActivePosition(sequence[currentIndex]);
    playBeep(settings.soundOn);

    const showMs = Math.max(300, Math.round(settings.intervalMs * 0.6));

    const hideTimer = window.setTimeout(() => {
      setActivePosition(null);
    }, showMs);

    const nextTimer = window.setTimeout(() => {
      if (currentIndex + 1 >= sequence.length) {
        finishSession();
      } else {
        setCurrentIndex(currentIndex + 1);
      }
    }, settings.intervalMs);

    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(nextTimer);
    };
  }, [status, currentIndex, sequence, settings.intervalMs, settings.soundOn]);

  const startSession = () => {
    const newSequence = generateSequence(
      settings.nBack,
      settings.trials,
      settings.gridSize * settings.gridSize,
    );
    const newResponses = new Array<boolean>(newSequence.length).fill(false);

    sequenceRef.current = newSequence;
    responsesRef.current = newResponses;

    setSequence(newSequence);
    setResponses(newResponses);
    setResult(null);
    setActivePosition(null);
    setCurrentIndex(0);
    setStatus('running');

    unlockAudio(settings.soundOn);
  };

  const stopSession = () => {
    sequenceRef.current = [];
    responsesRef.current = [];

    setSequence([]);
    setResponses([]);
    setResult(null);
    setActivePosition(null);
    setCurrentIndex(-1);
    setStatus('idle');
  };

  const pressMatch = () => {
    if (status !== 'running' || currentIndex < 0) {
      return;
    }
    if (responsesRef.current[currentIndex]) {
      return;
    }

    const newResponses = [...responsesRef.current];
    newResponses[currentIndex] = true;
    responsesRef.current = newResponses;
    setResponses(newResponses);
  };

  return {
    status,
    sequence,
    currentIndex,
    activePosition,
    responses,
    result,
    startSession,
    stopSession,
    pressMatch,
  };
}
