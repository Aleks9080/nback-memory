import { Button, Col, Container, Row } from 'react-bootstrap';
import GameGrid from '../components/GameGrid';
import SettingsPanel from '../components/SettingsPanel';
import StatsPanel from '../components/StatsPanel';
import { useSettings } from '../context/SettingsContext';

export default function TrainPage() {
  const { settings } = useSettings();

  return (
    <Container>
      <Row>
        <Col lg={8}>
          <h1 className="mb-2">Тренировка</h1>
          <p className="text-muted">
            {settings.nBack}-back · сетка {settings.gridSize}×{settings.gridSize} ·{' '}
            {settings.intervalMs} мс
          </p>

          <GameGrid gridSize={settings.gridSize} />

          <div className="text-center mt-3">
            <Button variant="success" disabled>
              <i className="bi bi-check-lg me-1" />
              Совпадает
            </Button>
          </div>
        </Col>

        <Col lg={4} className="mt-3 mt-lg-0">
          <SettingsPanel />
          <StatsPanel />
        </Col>
      </Row>
    </Container>
  );
}
