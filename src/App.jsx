import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Home from './pages/Home';
import ProjectDetails from './pages/ProjectDetails';
import NotFound from './pages/NotFound';
import Loader from './components/Loader';
import { BackToTop, ScrollManager, ScrollProgress } from './components/Chrome';
import { useTheme } from './hooks';

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [ready, setReady] = useState(false);

  // The site is mounted only after the loader finishes, so its entrance animations play on reveal.
  if (!ready) return <Loader onDone={() => setReady(true)} />;

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-reveal">
        <ScrollProgress />
        <ScrollManager />
        <Routes>
          <Route path="/" element={<Home theme={theme} onToggleTheme={toggleTheme} />} />
          <Route path="/projects/:slug" element={<ProjectDetails theme={theme} onToggleTheme={toggleTheme} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
