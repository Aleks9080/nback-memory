import { Card } from 'react-bootstrap';

export default function ProgressChart() {
  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>График прогресса</Card.Title>
        <Card.Text className="text-muted mb-0">
          Данных пока нет.
        </Card.Text>
      </Card.Body>
    </Card>
  );
}
