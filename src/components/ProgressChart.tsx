import { Card } from 'react-bootstrap';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { SessionResult } from '../types';

interface ProgressChartProps {
  sessions: SessionResult[];
  emptyText?: string;
}

export default function ProgressChart({
  sessions,
  emptyText = 'Данных пока нет.',
}: ProgressChartProps) {
  const data = sessions.map((session, index) => ({
    name: `#${index + 1}`,
    accuracy: session.accuracy,
  }));

  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>График прогресса</Card.Title>

        {data.length === 0 ? (
          <Card.Text className="text-muted mb-0">{emptyText}</Card.Text>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} tickFormatter={(value: number) => `${value}%`} />
              <Tooltip />
              <Line type="monotone" dataKey="accuracy" name="Точность" stroke="#0d6efd" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </Card.Body>
    </Card>
  );
}
