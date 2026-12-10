import { Container } from 'react-bootstrap';
import HistoryTable from '../components/HistoryTable';
import ProgressChart from '../components/ProgressChart';
import { useHistory } from '../context/HistoryContext';

export default function StatsPage() {
  const { sessions } = useHistory();

  return (
    <Container>
      <h1 className="mb-3">Статистика и прогресс</h1>
      <p className="text-muted">Сохранено сессий: {sessions.length}</p>
      <ProgressChart />
      <HistoryTable />
    </Container>
  );
}
