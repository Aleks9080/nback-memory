import { Card, ListGroup } from 'react-bootstrap';
import type { ScoreResult } from '../lib/scoring';

interface StatsPanelProps {
  currentStep: number;
  totalSteps: number;
  result: ScoreResult | null;
  running: boolean;
}

export default function StatsPanel({
  currentStep,
  totalSteps,
  result,
  running,
}: StatsPanelProps) {
  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>Статистика сессии</Card.Title>

        {result ? (
          <>
            {totalSteps > 0 && (
              <p className="text-muted mb-2">
                Зачётный стимул {currentStep} из {totalSteps}
              </p>
            )}
            <ListGroup variant="flush">
              <ListGroup.Item className="d-flex justify-content-between">
                <span>Попадания</span>
                <span>{result.hits}</span>
              </ListGroup.Item>
              <ListGroup.Item className="d-flex justify-content-between">
                <span>Пропуски</span>
                <span>{result.misses}</span>
              </ListGroup.Item>
              <ListGroup.Item className="d-flex justify-content-between">
                <span>Ложные срабатывания</span>
                <span>{result.falseAlarms}</span>
              </ListGroup.Item>
              <ListGroup.Item className="d-flex justify-content-between">
                <span>Верные отказы</span>
                <span>{result.correctRejections}</span>
              </ListGroup.Item>
              <ListGroup.Item className="d-flex justify-content-between">
                <span>Точность</span>
                <span>{result.accuracy}%</span>
              </ListGroup.Item>
            </ListGroup>
          </>
        ) : (
          <p className="text-muted mb-0">
            {running
              ? `Сейчас стимул ${currentStep} из ${totalSteps}`
              : 'Тренировка ещё не запущена.'}
          </p>
        )}
      </Card.Body>
    </Card>
  );
}
