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
    <Card className="mb-3 shadow-sm">
      <Card.Body>
        <Card.Title>Статистика сессии</Card.Title>

        {result ? (
          <ListGroup variant="flush">
            <ListGroup.Item className="d-flex justify-content-between">
              <span>
                <i className="bi bi-arrow-repeat me-2 text-white" />
                Текущий ход
              </span>
              <span>
                {currentStep} из {totalSteps}
              </span>
            </ListGroup.Item>
            <ListGroup.Item className="d-flex justify-content-between">
              <span>
                <i className="bi bi-check-circle me-2 text-white" />
                Попадания
              </span>
              <span>{result.hits}</span>
            </ListGroup.Item>
            <ListGroup.Item className="d-flex justify-content-between">
              <span>
                <i className="bi bi-x-circle me-2 text-white" />
                Пропуски
              </span>
              <span>{result.misses}</span>
            </ListGroup.Item>
            <ListGroup.Item className="d-flex justify-content-between">
              <span>
                <i className="bi bi-exclamation-triangle me-2 text-white" />
                Ложные срабатывания
              </span>
              <span>{result.falseAlarms}</span>
            </ListGroup.Item>
            <ListGroup.Item className="d-flex justify-content-between">
              <span>
                <i className="bi bi-shield-check me-2 text-white" />
                Верные отказы
              </span>
              <span>{result.correctRejections}</span>
            </ListGroup.Item>
            <ListGroup.Item className="d-flex justify-content-between">
              <span>
                <i className="bi bi-percent me-2 text-white" />
                Точность
              </span>
              <strong>{result.accuracy}%</strong>
            </ListGroup.Item>
          </ListGroup>
        ) : (
          <p className="text-muted mb-0">
            {running ? 'Тренировка идёт.' : 'Тренировка ещё не запущена.'}
          </p>
        )}
      </Card.Body>
    </Card>
  );
}
