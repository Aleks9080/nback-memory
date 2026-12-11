import { useEffect, useState } from 'react';
import { Badge, Button, Card, Col, Container, Row } from 'react-bootstrap';
import GameGrid from '../components/GameGrid';

const modes = [
  {
    level: 1,
    icon: 'bi-1-circle-fill',
    label: 'Лёгкий',
    text: 'Нужно определить, совпадает ли текущая позиция с предыдущей.',
  },
  {
    level: 2,
    icon: 'bi-2-circle-fill',
    label: 'Средний',
    text: 'Текущая позиция сравнивается с той, что была два шага назад.',
  },
  {
    level: 3,
    icon: 'bi-3-circle-fill',
    label: 'Сложный',
    text: 'Сравнение идёт с позицией три шага назад, такие совпадения сложнее замечать.',
  },
];

const features = [
  {
    icon: 'bi-sliders',
    text: 'Скорость тренировки и сетка от 2×2 до 5×5 настраиваются под себя',
  },
  {
    icon: 'bi-bar-chart-line',
    text: 'Прогресс строится по истории сессий, она хранится в браузере',
  },
];

export default function HomePage() {
  const [demoPosition, setDemoPosition] = useState<number | null>(4);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let alive = true;
    let timer = 0;

    const step = () => {
      if (!alive) {
        return;
      }
      setDemoPosition(Math.floor(Math.random() * 9));
      timer = window.setTimeout(() => {
        if (!alive) {
          return;
        }
        setDemoPosition(null);
        timer = window.setTimeout(step, 450);
      }, 650);
    };

    step();

    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <Container>
      <Row className="align-items-center mb-4">
        <Col lg={7}>
          <h1 className="mb-3 text-center text-lg-start">Тренажёр рабочей памяти N-back</h1>
          <p className="lead">
            На экране появляется сетка, в одной из клеток по очереди подсвечивается
            позиция. Нужно нажать кнопку «Совпадает», если текущая позиция
            повторяет ту, которая была N шагов назад.
          </p>
          <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-lg-start">
            <Button href="#/train" variant="primary" size="lg">
              <i className="bi bi-play-fill me-1" />
              К тренировке
            </Button>
            <Button href="#/stats" variant="outline-secondary" size="lg">
              <i className="bi bi-bar-chart me-1" />
              Статистика
            </Button>
          </div>
        </Col>

        <Col lg={5} className="mt-4 mt-lg-0 text-center">
          <GameGrid gridSize={3} activePosition={demoPosition} />
        </Col>
      </Row>

      <Row>
        {modes.map((mode) => (
          <Col md={4} key={mode.level} className="mb-3">
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <Card.Title className="mb-0">
                    <i className={`bi ${mode.icon} me-2 text-primary`} />
                    {mode.level}-back
                  </Card.Title>
                  <Badge bg="secondary">{mode.label}</Badge>
                </div>
                <Card.Text className="mb-0">{mode.text}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="mt-1">
        {features.map((feature) => (
          <Col md={6} key={feature.icon} className="mb-3">
            <div className="d-flex gap-2">
              <i className={`bi ${feature.icon} text-primary fs-5`} />
              <span>{feature.text}</span>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
