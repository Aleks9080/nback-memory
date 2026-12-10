import { useState } from 'react';
import { Button, Container, Form } from 'react-bootstrap';
import HistoryTable from '../components/HistoryTable';
import ProgressChart from '../components/ProgressChart';
import { useHistory } from '../context/HistoryContext';

export default function StatsPage() {
  const { sessions, clearHistory } = useHistory();
  const [mode, setMode] = useState('all');

  const filtered =
    mode === 'all' ? sessions : sessions.filter((session) => session.nBack === Number(mode));
  const emptyText =
    sessions.length > 0 ? 'Нет сессий с выбранным режимом.' : undefined;

  const handleClear = () => {
    if (window.confirm('Очистить всю историю тренировок?')) {
      clearHistory();
    }
  };

  return (
    <Container>
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h1 className="mb-0">Статистика и прогресс</h1>
        <Button
          variant="outline-danger"
          size="sm"
          onClick={handleClear}
          disabled={sessions.length === 0}
        >
          <i className="bi bi-trash me-1" />
          Очистить историю
        </Button>
      </div>

      <div className="mb-3" style={{ maxWidth: 240 }}>
        <Form.Label htmlFor="modeFilter">Режим</Form.Label>
        <Form.Select
          id="modeFilter"
          value={mode}
          onChange={(event) => setMode(event.target.value)}
        >
          <option value="all">Все режимы</option>
          <option value="1">1-back</option>
          <option value="2">2-back</option>
          <option value="3">3-back</option>
        </Form.Select>
      </div>

      <ProgressChart sessions={filtered} emptyText={emptyText} />
      <HistoryTable sessions={filtered} emptyText={emptyText} />
    </Container>
  );
}
