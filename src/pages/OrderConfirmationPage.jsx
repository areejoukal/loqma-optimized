// src/pages/OrderConfirmationPage.jsx
import { useLocation, Link as RouterLink } from 'react-router-dom';
import { Box, Button, Card, CardContent, Container, Stack, Typography } from '@mui/material';
import { motion, useReducedMotion } from 'framer-motion';
import CheckIcon from '@mui/icons-material/Check';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { useAppSettings } from '../context/AppSettingsContext';
import { formatPrice } from '../utils/formatPrice';
import SEO from '../components/seo/SEO';
import Reveal from '../components/common/Reveal';
import OrderSteps from '../components/common/OrderSteps';
import { DotOrnament } from '../components/common/Ornament';

export default function OrderConfirmationPage() {
  const { t, lang } = useAppSettings();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const order = location.state?.order
    || JSON.parse(sessionStorage.getItem('loqma:lastOrder') || 'null');

  if (!order) {
    return (
      <Container maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
        <SEO title={t('metaConfirmationTitle')} description={t('metaConfirmationDescription')} path="/order-confirmation" noindex />
        <Typography variant="h3" component="h1" sx={{ mb: 2 }}>{t('notFoundTitle')}</Typography>
        <Typography color="textSecondary" sx={{ mb: 3 }}>{t('notFoundText')}</Typography>
        <Button component={RouterLink} to="/menu" variant="contained" size="large">
          {t('returnToMenu')}
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, md: 6 }, pb: { xs: 8, md: 11 } }}>
      <SEO
        title={t('metaConfirmationTitle')}
        description={t('metaConfirmationDescription')}
        path="/order-confirmation"
        noindex
      />

      <OrderSteps current={3} sx={{ mb: { xs: 4.5, md: 6 } }} />

      <Reveal>
        <Card sx={{ borderRadius: { xs: '120px 120px 30px 30px', md: '150px 150px 34px 34px' } }}>
          <CardContent sx={{ textAlign: 'center', px: { xs: 3, md: 5 }, py: { xs: 5, md: 6 } }}>
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: 'spring',
                stiffness: 220,
                damping: 16,
                delay: shouldReduceMotion ? 0 : 0.15,
              }}
              style={{ display: 'flex', justifyContent: 'center' }}
            >
              <Box
                sx={{
                  width: 96,
                  height: 108,
                  borderRadius: '999px 999px 24px 24px',
                  bgcolor: 'custom.brandSoft',
                  border: '2px solid',
                  borderColor: 'primary.main',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 3,
                }}
              >
                <CheckIcon sx={{ fontSize: 52, color: 'primary.main' }} />
              </Box>
            </motion.div>

            <Typography variant="h2" component="h1" sx={{ mb: 1.5 }}>
              {t('confirmationTitle')}
            </Typography>
            <DotOrnament align="center" sx={{ mb: 3.5 }} />

            {/* الرقم المرجعي كتذكرة */}
            <Box
              sx={{
                border: '1.5px dashed',
                borderColor: 'custom.accent',
                borderRadius: '20px',
                bgcolor: 'custom.accentSoft',
                px: 3,
                py: 2,
                mb: 3.5,
              }}
            >
              <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>
                {t('confirmationRef')}
              </Typography>
              <Typography
                dir="ltr"
                sx={{ fontSize: '28px', fontWeight: 800, letterSpacing: '0.08em', lineHeight: 1.35 }}
              >
                {order.ref}
              </Typography>
            </Box>

            {order.subtotal !== undefined && (
              <Stack spacing={1.75} sx={{ textAlign: 'start', mb: 3 }}>
                <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="textSecondary">{t('subtotal')}</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {formatPrice(order.subtotal, lang)}
                  </Typography>
                </Stack>
                {order.delivery !== undefined && (
                  <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="textSecondary">{t('deliveryFee')}</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {order.delivery === 0 ? t('deliveryFree') : formatPrice(order.delivery, lang)}
                    </Typography>
                  </Stack>
                )}
                {order.discount > 0 && (
                  <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                    <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 700 }}>
                      {t('discount')}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 700 }}>
                      −{formatPrice(order.discount, lang)}
                    </Typography>
                  </Stack>
                )}
                <Box aria-hidden="true" sx={{ borderTop: '1.5px dashed', borderColor: 'custom.sandDeep' }} />
                <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <Typography variant="body1" sx={{ fontWeight: 800 }}>{t('confirmationTotal')}</Typography>
                  <Typography sx={{ fontSize: '27px', fontWeight: 800, color: 'primary.main' }}>
                    {formatPrice(order.total, lang)}
                  </Typography>
                </Stack>
              </Stack>
            )}

            {/* تذكير بالطبيعة التجريبية */}
            <Stack
              direction="row"
              spacing={1.25}
              sx={{
                alignItems: 'flex-start',
                textAlign: 'start',
                borderRadius: '18px',
                bgcolor: 'custom.sandSoft',
                border: '1px solid',
                borderColor: 'custom.sand',
                px: 2.5,
                py: 2,
                mb: 3.5,
              }}
            >
              <InfoOutlinedIcon sx={{ color: 'custom.accentStrong', flexShrink: 0, mt: 0.25 }} />
              <Typography variant="body2" color="textSecondary">
                <Box component="span" sx={{ fontWeight: 800, color: 'text.primary' }}>
                  {t('demoNoticeTitle')}
                  {' — '}
                </Box>
                {t('demoNoticeText')}
              </Typography>
            </Stack>

            <Stack spacing={1.5}>
              <Button
                component={RouterLink}
                to="/menu"
                variant="contained"
                color="secondary"
                size="large"
                fullWidth
              >
                {t('returnToMenu')}
              </Button>
              <Button component={RouterLink} to="/" variant="outlined" fullWidth>
                {t('returnHome')}
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Reveal>
    </Container>
  );
}
