import { useEffect, useRef } from 'react';
import { Alert, Badge, Button, Col, Container, Row } from 'react-bootstrap';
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
        <Col lg={8} className="order-lg-2">
          <h1 className="mb-3">Тренировка</h1>
          <div className="d-flex flex-wrap gap-2 mb-3">
            <Badge bg="primary">{settings.nBack}-back</Badge>
            <Badge bg="secondary">
              Сетка {settings.gridSize}×{settings.gridSize}
            </Badge>
            <Badge bg="secondary">{settings.trials} повторений</Badge>
            <Badge bg="secondary">{settings.intervalMs} мс</Badge>
          </div>

          <GameGrid
            gridSize={settings.gridSize}
            activePosition={session.activePosition}
          />

          <div className="d-flex gap-2 mt-3 mx-auto" style={{ maxWidth: 340 }}>
            {session.status === 'idle' ? (
              <Button variant="primary" size="lg" className="flex-fill" onClick={handleStart}>
                <i className="bi bi-play-fill me-1" />
                Начать
              </Button>
            ) : (
              <>
                <Button
                  variant="success"
                  size="lg"
                  className="flex-fill"
                  onClick={session.pressMatch}
                  disabled={!running || pressedCurrent}
                >
                  <i className="bi bi-check-lg me-1" />
                  Совпадает
                </Button>
                <Button
                  variant="outline-danger"
                  size="lg"
                  className="flex-fill"
                  onClick={session.stopSession}
                >
                  <i className="bi bi-x-lg me-1" />
                  Сбросить
                </Button>
              </>
            )}
          </div>
        </Col>

        <Col lg={4} className="mt-3 mt-lg-0 order-lg-1">
          {session.status === 'idle' ? (
            <SettingsPanel />
          ) : (
            <>
              <StatsPanel
                currentStep={Math.min(scoredCurrent, scoredTotal)}
                totalSteps={scoredTotal}
                result={shownScore}
                running={running}
              />
              {session.status === 'finished' && session.result && (
                <Alert
                  variant="success"
                  className="mb-3 text-white"
                  style={{
                    backgroundColor: 'var(--bs-success)',
                    borderColor: 'var(--bs-success)',
                  }}
                >
                  Сессия завершена. Точность: {session.result.accuracy}%. Результат
                  сохранён в историю, его можно посмотреть на{' '}
                  <Alert.Link href="#/stats" className="text-white">странице статистики</Alert.Link>.
                </Alert>
              )}
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
}
