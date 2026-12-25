import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Home } from './pages/Home';

export function App() {
  useEffect(() => {
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'fa';
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Home />
    </MotionConfig>
  );
}

export default App;
