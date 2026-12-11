import { Card, Form } from 'react-bootstrap';
import { useSettings } from '../context/SettingsContext';
import type { GridSize, NBackLevel } from '../types';

interface SettingsPanelProps {
  disabled?: boolean;
}

export default function SettingsPanel({ disabled = false }: SettingsPanelProps) {
  const { settings, updateSettings } = useSettings();

  return (
    <Card className="mb-3 shadow-sm">
      <Card.Body>
        <Card.Title>Настройки</Card.Title>

        <Form.Group className="mb-3" controlId="nBackSelect">
          <Form.Label>Режим</Form.Label>
          <Form.Select
            value={settings.nBack}
            disabled={disabled}
            onChange={(event) =>
              updateSettings({ nBack: Number(event.target.value) as NBackLevel })
            }
          >
            <option value={1}>1-back</option>
            <option value={2}>2-back</option>
            <option value={3}>3-back</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3" controlId="trialsSelect">
          <Form.Label>Число повторений</Form.Label>
          <Form.Select
            value={settings.trials}
            disabled={disabled}
            onChange={(event) =>
              updateSettings({ trials: Number(event.target.value) })
            }
          >
            <option value={20}>20</option>
            <option value={30}>30</option>
            <option value={40}>40</option>
            <option value={50}>50</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3" controlId="gridSizeSelect">
          <Form.Label>Размер сетки</Form.Label>
          <Form.Select
            value={settings.gridSize}
            disabled={disabled}
            onChange={(event) =>
              updateSettings({ gridSize: Number(event.target.value) as GridSize })
            }
          >
            <option value={2}>2×2</option>
            <option value={3}>3×3</option>
            <option value={4}>4×4</option>
            <option value={5}>5×5</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3" controlId="speedRange">
          <Form.Label>Скорость: {settings.intervalMs} мс</Form.Label>
          <Form.Range
            min={1000}
            max={3200}
            step={200}
            value={settings.intervalMs}
            disabled={disabled}
            onChange={(event) =>
              updateSettings({ intervalMs: Number(event.target.value) })
            }
          />
        </Form.Group>

        <Form.Check
          type="switch"
          label="Звук"
          checked={settings.soundOn}
          disabled={disabled}
          onChange={(event) =>
            updateSettings({ soundOn: event.target.checked })
          }
        />
      </Card.Body>
    </Card>
  );
}
