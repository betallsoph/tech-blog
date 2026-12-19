import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ensureSeeded } from './db/database';
import { ContextPage } from './pages/ContextPage';
import { CyclePage } from './pages/CyclePage';
import { DataPage } from './pages/DataPage';
import { HomePage } from './pages/HomePage';
import { PhotoPage } from './pages/PhotoPage';
import { StudyPage } from './pages/StudyPage';
import { TopicsPage } from './pages/TopicsPage';

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    void ensureSeeded().then(() => setReady(true));
  }, []);

  if (!ready) {
    return (
      <div className="app-shell">
        <p className="muted">Đang tải dữ liệu cục bộ…</p>
      </div>
    );
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="topics" element={<TopicsPage />} />
        <Route path="topics/:topicId" element={<TopicsPage />} />
        <Route path="context" element={<ContextPage />} />
        <Route path="study" element={<StudyPage />} />
        <Route path="photo" element={<PhotoPage />} />
        <Route path="cycle" element={<CyclePage />} />
        <Route path="data" element={<DataPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}