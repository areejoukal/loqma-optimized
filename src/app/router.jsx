// src/app/router.jsx
// الصفحات تُحمّل كسولًا حسب المسار (تقسيم كود)، مع هيكل تحميل لائق.
import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Box, Container, Skeleton } from '@mui/material';

import HomePage from '../pages/HomePage'; // الصفحة الرئيسية فورية لتجنّب إزاحة التخطيط (CLS) عند استبدال هيكل التحميل
const MenuPage = lazy(() => import('../pages/MenuPage'));
const ProductDetailsPage = lazy(() => import('../pages/ProductDetailsPage'));
const CartPage = lazy(() => import('../pages/CartPage'));
const CheckoutPage = lazy(() => import('../pages/CheckoutPage'));
const OrderConfirmationPage = lazy(() => import('../pages/OrderConfirmationPage'));
const AboutPage = lazy(() => import('../pages/AboutPage'));
const ContactPage = lazy(() => import('../pages/ContactPage'));
const FaqPage = lazy(() => import('../pages/FaqPage'));
const WishlistPage = lazy(() => import('../pages/WishlistPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

function PageFallback() {
  return (
    <Container maxWidth="lg" sx={{ py: 5 }} aria-busy="true">
      <Skeleton variant="rounded" height={150} sx={{ mb: 4, borderRadius: '28px' }} />
      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
        }}
      >
        {[0, 1, 2].map((i) => (
          <Box key={i}>
            <Skeleton variant="rectangular" sx={{ aspectRatio: '4 / 3', borderRadius: '22px' }} />
            <Skeleton variant="text" width="70%" sx={{ mt: 1 }} />
            <Skeleton variant="text" width="45%" />
          </Box>
        ))}
      </Box>
    </Container>
  );
}

export default function AppRouter() {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
      transition={{ duration: shouldReduceMotion ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
      }}
    >
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/menu/:slug" element={<ProductDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </motion.div>
  );
}
