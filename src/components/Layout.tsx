import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link, NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <>
      <Navbar bg="dark" variant="dark" expand="md" className="border-bottom border-secondary-subtle">
        <Container>
          <Navbar.Brand as={Link} to="/">
            <i className="bi bi-grid-3x3-gap-fill me-2" />
            N-back Memory
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="main-nav" />
          <Navbar.Collapse id="main-nav">
            <Nav className="ms-auto">
              <Nav.Link as={NavLink} to="/" end>
                <i className="bi bi-house me-1" />
                Главная
              </Nav.Link>
              <Nav.Link as={NavLink} to="/train">
                <i className="bi bi-play-circle me-1" />
                Тренировка
              </Nav.Link>
              <Nav.Link as={NavLink} to="/stats">
                <i className="bi bi-bar-chart me-1" />
                Статистика
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <main className="py-4 flex-fill">
        <Outlet />
      </main>

      <footer className="border-top py-3 mt-2">
        <Container className="text-muted text-center small">
          Тренажёр рабочей памяти N-back
        </Container>
      </footer>
    </>
  );
}
