// src/app/App.jsx
import { useEffect } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import AppRouter from './router';

// إعادة التمرير لأعلى الصفحة عند تغيير المسار،
// مع احترام روابط داخل الصفحة (#hash) إن وُجدت.
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const location = useLocation();

  return (
    // reducedMotion="user": كل حركات framer-motion تحترم تفضيل النظام
    <MotionConfig reducedMotion="user">
      <MainLayout>
        <ScrollToTop />
        <AnimatePresence mode="wait" initial={false}>
          <AppRouter key={location.pathname} />
        </AnimatePresence>
      </MainLayout>
    </MotionConfig>
  );
}
