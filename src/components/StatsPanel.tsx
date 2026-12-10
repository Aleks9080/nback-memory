import { Card } from 'react-bootstrap';

export default function StatsPanel() {
  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>Статистика сессии</Card.Title>
        <Card.Text className="text-muted mb-0">
          Пока пусто, тренировка ещё не запущена.
        </Card.Text>
      </Card.Body>
    </Card>
  );
}
