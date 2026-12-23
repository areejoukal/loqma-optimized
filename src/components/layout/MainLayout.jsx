// src/components/layout/MainLayout.jsx
import { Box } from '@mui/material';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function MainLayout({ children }) {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Box
        component="main"
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          // شريط التنقل ثابت: الرئيسية ينساب البطل تحتها، وبقية الصفحات تُزاح بمقدار ارتفاعه
          pt: isHome ? 0 : { xs: '64px', md: '76px' },
        }}
      >
        {children}
      </Box>
      <Footer />
    </Box>
  );
}
