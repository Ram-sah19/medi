import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StressProvider } from './context/StressContext';
import { JournalProvider } from './context/JournalContext';
import Layout from './components/layout/Layout';
import DashboardPage from './pages/DashboardPage';
import TrendsPage from './pages/TrendsPage';
import ExercisesPage from './pages/ExercisesPage';
import JournalPage from './pages/JournalPage';
import InsightsPage from './pages/InsightsPage';

export default function App() {
  return (
    <BrowserRouter>
      <StressProvider>
        <JournalProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/trends" element={<TrendsPage />} />
              <Route path="/exercises" element={<ExercisesPage />} />
              <Route path="/journal" element={<JournalPage />} />
              <Route path="/insights" element={<InsightsPage />} />
            </Route>
          </Routes>
        </JournalProvider>
      </StressProvider>
    </BrowserRouter>
  );
}
