import { Card, Table } from 'react-bootstrap';
import type { SessionResult } from '../types';

interface HistoryTableProps {
  sessions: SessionResult[];
  emptyText?: string;
}

function formatDate(value: string): string {
  return new Date(value).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function HistoryTable({
  sessions,
  emptyText = 'Сохранённых тренировок пока нет.',
}: HistoryTableProps) {
  const rows = [...sessions].reverse();

  return (
    <Card className="mb-3 shadow-sm">
      <Card.Body>
        <Card.Title>История сессий</Card.Title>

        {rows.length === 0 ? (
          <Card.Text className="text-muted mb-0">{emptyText}</Card.Text>
        ) : (
          <Table responsive striped hover className="mb-0">
            <thead>
              <tr>
                <th>Дата</th>
                <th>Режим</th>
                <th>Сетка</th>
                <th>Скорость</th>
                <th>Повторения</th>
                <th>Попадания</th>
                <th>Пропуски</th>
                <th>Ложные</th>
                <th>Точность</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((session) => (
                <tr key={session.id}>
                  <td>{formatDate(session.date)}</td>
                  <td>{session.nBack}-back</td>
                  <td>
                    {session.gridSize}×{session.gridSize}
                  </td>
                  <td>{session.intervalMs} мс</td>
                  <td>{session.trials}</td>
                  <td>{session.hits}</td>
                  <td>{session.misses}</td>
                  <td>{session.falseAlarms}</td>
                  <td>{session.accuracy}%</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card.Body>
    </Card>
  );
}
