// src/components/home/HowItWorks.jsx
import { useEffect } from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';
import { motion, useReducedMotion } from 'framer-motion';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CheckIcon from '@mui/icons-material/Check';
import { useLocation } from 'react-router-dom';

import { useAppSettings } from '../../context/AppSettingsContext';
import { useCart } from '../../context/CartContext';
import Reveal from '../common/Reveal';
import SectionTitle from '../common/SectionTitle';

const ORDER_DONE_KEY = 'loqma:orderCompleted';

export default function HowItWorks() {
  const { t } = useAppSettings();
  const { totalQuantity } = useCart();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  // حالة مشتقة: اكتمل طلب سابق (محفوظ) أو نحن في صفحة التأكيد،
  // وتُلغى بمجرد بدء سلة جديدة — دون setState داخل effects.
  let storedCompleted = false;
  try {
    storedCompleted = localStorage.getItem(ORDER_DONE_KEY) === 'true';
  } catch { /* ignore */ }
  const orderCompleted = totalQuantity === 0
    && (storedCompleted || location.pathname === '/order-confirmation');

  useEffect(() => {
    try {
      if (location.pathname === '/order-confirmation') {
        localStorage.setItem(ORDER_DONE_KEY, 'true');
      } else if (totalQuantity > 0) {
        localStorage.removeItem(ORDER_DONE_KEY);
      }
    } catch { /* ignore */ }
  }, [location.pathname, totalQuantity]);

  const hasCartItems = totalQuantity > 0;
  const isOnCheckout = location.pathname === '/checkout';

  let currentStep = 1;
  if (orderCompleted) currentStep = 4;
  else if (isOnCheckout) currentStep = 3;
  else if (hasCartItems) currentStep = 2;

  const hasAnyActivity = hasCartItems || isOnCheckout || orderCompleted;

  const steps = [
    { icon: RestaurantMenuIcon, title: t('hiw1Title'), desc: t('hiw1Desc') },
    { icon: AddShoppingCartIcon, title: t('hiw2Title'), desc: t('hiw2Desc') },
    { icon: CheckCircleIcon, title: t('hiw3Title'), desc: t('hiw3Desc') },
  ];

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.14, delayChildren: 0.05 } },
  };
  const item = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0.01 : 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
      <Reveal>
        <SectionTitle title={t('hiwTitle')} subtitle={t('hiwSubtitle')} align="center" />
      </Reveal>

      <Box sx={{ position: 'relative' }}>
        {/* خط وصل منقّط بين الخطوات على الشاشات الواسعة */}
        <Box
          aria-hidden="true"
          sx={{
            display: { xs: 'none', md: 'block' },
            position: 'absolute',
            top: 52,
            insetInline: '18%',
            borderTop: '2.5px dashed',
            borderColor: 'custom.sandDeep',
            opacity: 0.7,
          }}
        />
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, minmax(0, 1fr))' },
              gap: { xs: 2.5, md: 4 },
              position: 'relative',
            }}
          >
            {steps.map((step, i) => {
              const stepNumber = i + 1;
              const isCompleted = hasAnyActivity && stepNumber < currentStep;
              const isCurrent = hasAnyActivity && stepNumber === currentStep;
              const isUpcoming = hasAnyActivity && stepNumber > currentStep;

              let badgeContent = stepNumber;
              if (isCompleted) badgeContent = <CheckIcon sx={{ fontSize: 16 }} />;
              else if (isCurrent && stepNumber === 2 && totalQuantity > 0) badgeContent = totalQuantity;

              return (
                <motion.div key={step.title} variants={item} style={{ height: '100%' }}>
                  <Stack
                    spacing={1.75}
                    sx={{
                      alignItems: 'center',
                      textAlign: 'center',
                      height: '100%',
                      px: { xs: 3, md: 3.5 },
                      py: { xs: 3.5, md: 4 },
                      borderRadius: '26px',
                      bgcolor: isCurrent ? 'custom.brandSubtle' : 'background.paper',
                      border: '1.5px solid',
                      borderColor: isCurrent ? 'primary.main' : 'custom.border',
                      boxShadow: isCurrent
                        ? '0 16px 32px rgba(53,69,47,0.14)'
                        : '0 2px 10px rgba(53,69,47,0.06)',
                      opacity: isUpcoming ? 0.72 : 1,
                      transition: 'all 0.35s ease',
                    }}
                  >
                    <Box sx={{ position: 'relative' }}>
                      <Box
                        sx={{
                          width: 88,
                          height: 98,
                          borderRadius: '999px 999px 20px 20px',
                          bgcolor: isCompleted
                            ? 'success.light'
                            : isCurrent ? 'custom.brandSoft' : 'custom.sandSoft',
                          border: '1.5px solid',
                          borderColor: isCompleted
                            ? 'success.main'
                            : isCurrent ? 'primary.main' : 'custom.sand',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'all 0.35s ease',
                        }}
                      >
                        <step.icon
                          sx={{
                            fontSize: 38,
                            color: isCompleted
                              ? 'success.main'
                              : isCurrent ? 'primary.main' : 'custom.brandMoss',
                          }}
                        />
                      </Box>
                      <Box
                        sx={{
                          position: 'absolute',
                          top: -8,
                          insetInlineEnd: -10,
                          minWidth: 30,
                          height: 30,
                          paddingInline: '7px',
                          borderRadius: '999px',
                          bgcolor: isCompleted ? 'success.main' : 'secondary.main',
                          color: isCompleted ? '#FFFFFF' : 'secondary.contrastText',
                          border: '2.5px solid',
                          borderColor: 'background.default',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 14,
                          fontWeight: 800,
                        }}
                      >
                        {badgeContent}
                      </Box>
                    </Box>

                    <Typography variant="h4" component="h3">
                      {step.title}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ maxWidth: 280 }}>
                      {step.desc}
                    </Typography>
                  </Stack>
                </motion.div>
              );
            })}
          </Box>
        </motion.div>
      </Box>
    </Container>
  );
}
