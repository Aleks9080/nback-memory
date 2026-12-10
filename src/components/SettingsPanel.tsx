import { Card } from 'react-bootstrap';

export default function SettingsPanel() {
  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>Настройки</Card.Title>
        <Card.Text className="text-muted mb-0">
          Здесь будут настройки тренировки.
        </Card.Text>
      </Card.Body>
    </Card>
  );
}
