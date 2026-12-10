import { Card } from 'react-bootstrap';

export default function HistoryTable() {
  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>История сессий</Card.Title>
        <Card.Text className="text-muted mb-0">
          Сохранённых тренировок пока нет.
        </Card.Text>
      </Card.Body>
    </Card>
  );
}
