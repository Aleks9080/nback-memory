import { useEffect, useRef } from 'react';
import { Alert, Button, Col, Container, Row } from 'react-bootstrap';
import GameGrid from '../components/GameGrid';
import SettingsPanel from '../components/SettingsPanel';
import StatsPanel from '../components/StatsPanel';
import { useHistory } from '../context/HistoryContext';
import { useSettings } from '../context/SettingsContext';
import { useNBackSession } from '../hooks/useNBackSession';
import { scoreSession } from '../lib/scoring';

export default function TrainPage() {
  const { settings } = useSettings();
  const { addSession } = useHistory();
  const session = useNBackSession(settings);
  const savedRef = useRef<boolean>(false);

  const running = session.status === 'running';
  const scoredTotal = Math.max(session.sequence.length - settings.nBack, 0);
  const scoredCurrent = Math.max(session.currentIndex - settings.nBack + 1, 0);
  const pressedCurrent = session.currentIndex >= 0
    ? Boolean(session.responses[session.currentIndex])
    : false;
  const liveScore = running && session.sequence.length > 0
    ? scoreSession(
        session.sequence.slice(0, session.currentIndex + 1),
        session.responses,
        settings.nBack,
      )
    : null;
  const shownScore = session.result ?? liveScore;

  useEffect(() => {
    if (session.status !== 'finished' || !session.result || savedRef.current) {
      return;
    }

    savedRef.current = true;
    addSession({
      nBack: settings.nBack,
      gridSize: settings.gridSize,
      intervalMs: settings.intervalMs,
      trials: session.result.hits + session.result.misses + session.result.falseAlarms + session.result.correctRejections,
      hits: session.result.hits,
      misses: session.result.misses,
      falseAlarms: session.result.falseAlarms,
      correctRejections: session.result.correctRejections,
      accuracy: session.result.accuracy,
    });
  }, [session.status, session.result, addSession, settings]);

  const handleStart = () => {
    savedRef.current = false;
    session.startSession();
  };

  return (
    <Container>
      <Row>
        <Col lg={8}>
          <h1 className="mb-2">Тренировка</h1>
          <p className="text-muted">
            {settings.nBack}-back · сетка {settings.gridSize}×{settings.gridSize} ·{' '}
            {settings.intervalMs} мс
          </p>

          <GameGrid
            gridSize={settings.gridSize}
            activePosition={session.activePosition}
          />

          <div className="text-center mt-3">
            {!running ? (
              <Button variant="primary" onClick={handleStart}>
                <i className="bi bi-play-fill me-1" />
                Начать
              </Button>
            ) : (
              <>
                <Button
                  variant="success"
                  size="lg"
                  onClick={session.pressMatch}
                  disabled={pressedCurrent}
                  className="me-2"
                >
                  <i className="bi bi-check-lg me-1" />
                  Совпадает
                </Button>
                <Button variant="outline-danger" onClick={session.stopSession}>
                  <i className="bi bi-x-lg me-1" />
                  Сбросить
                </Button>
              </>
            )}
          </div>

          {session.status === 'running' && (
            <p className="text-muted text-center mt-2 mb-0">
              Зачётный стимул {Math.min(scoredCurrent, scoredTotal)} из {scoredTotal}
            </p>
          )}

          {session.status === 'finished' && session.result && (
            <Alert variant="success" className="mt-3">
              Сессия завершена. Точность: {session.result.accuracy}%. Результат
              сохранён в историю, его можно посмотреть на странице статистики.
            </Alert>
          )}
        </Col>

        <Col lg={4} className="mt-3 mt-lg-0">
          <SettingsPanel disabled={running} />
          <StatsPanel
            currentStep={Math.min(scoredCurrent, scoredTotal)}
            totalSteps={scoredTotal}
            result={shownScore}
            running={running}
          />
        </Col>
      </Row>
    </Container>
  );
}
