import { Button, Card, Col, Container, Row } from 'react-bootstrap';

const modes = [
  {
    level: 1,
    text: 'Нужно определить, совпадает ли текущая позиция с предыдущей.',
  },
  {
    level: 2,
    text: 'Текущая позиция сравнивается с той, что была два шага назад.',
  },
  {
    level: 3,
    text: 'Самый сложный вариант: сравнение идёт с позицией три шага назад.',
  },
];

export default function HomePage() {
  return (
    <Container>
      <h1 className="mb-3">Тренажёр рабочей памяти N-back</h1>
      <p className="lead">
        На экране появляется сетка, в одной из клеток по очереди подсвечивается
        позиция. Нужно нажать кнопку «Совпадает», если текущая позиция
        повторяет ту, которая была N шагов назад.
      </p>

      <Button href="#/train" variant="primary" className="mb-4">
        <i className="bi bi-play-fill me-1" />
        К тренировке
      </Button>

      <Row>
        {modes.map((mode) => (
          <Col md={4} key={mode.level} className="mb-3">
            <Card className="h-100">
              <Card.Body>
                <Card.Title>{mode.level}-back</Card.Title>
                <Card.Text>{mode.text}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
