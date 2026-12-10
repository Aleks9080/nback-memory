import { HashRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { HistoryProvider } from './context/HistoryContext';
import { SettingsProvider } from './context/SettingsContext';
import HomePage from './pages/HomePage';
import StatsPage from './pages/StatsPage';
import TrainPage from './pages/TrainPage';

export default function App() {
  return (
    <SettingsProvider>
      <HistoryProvider>
        <HashRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="train" element={<TrainPage />} />
              <Route path="stats" element={<StatsPage />} />
            </Route>
          </Routes>
        </HashRouter>
      </HistoryProvider>
    </SettingsProvider>
  );
}
