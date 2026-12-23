// src/pages/NotFoundPage.jsx
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { useAppSettings } from '../context/AppSettingsContext';
import SEO from '../components/seo/SEO';
import { ArchPattern, DotOrnament } from '../components/common/Ornament';

export default function NotFoundPage() {
  const { t } = useAppSettings();
  const shouldReduceMotion = useReducedMotion();

  return (
    <Container maxWidth="md" sx={{ py: { xs: 5, md: 8 }, pb: { xs: 8, md: 11 } }}>
      <SEO title={t('metaNotFoundTitle')} description={t('metaNotFoundDescription')} path="/404" noindex />

      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          textAlign: 'center',
          borderRadius: { xs: '150px 150px 30px 30px', md: '220px 220px 38px 38px' },
          bgcolor: 'custom.sandSoft',
          border: '1.5px solid',
          borderColor: 'custom.sand',
          px: { xs: 3, md: 6 },
          pt: { xs: 7, md: 9 },
          pb: { xs: 5.5, md: 7 },
        }}
      >
        <ArchPattern
          color="rgba(143,163,127,0.4)"
          sx={{ width: 320, height: 400, top: -190, insetInlineStart: -110 }}
        />
        <ArchPattern
          color="rgba(185,95,67,0.28)"
          sx={{ width: 320, height: 400, bottom: -230, insetInlineEnd: -110 }}
        />

        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.86, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Typography
              aria-hidden="true"
              sx={{
                fontSize: { xs: '92px', md: '140px' },
                lineHeight: 1.05,
                fontWeight: 800,
                color: 'primary.main',
                fontFamily: (theme) => theme.typography.h1.fontFamily,
                letterSpacing: '0.02em',
              }}
            >
              404
            </Typography>
          </motion.div>

          <DotOrnament align="center" sx={{ my: 2.5 }} />
          <Typography variant="h3" component="h1" sx={{ mb: 1.5 }}>
            {t('notFoundSubtitle')}
          </Typography>
          <Typography variant="body1" color="textSecondary" sx={{ mb: 4, maxWidth: 440, mx: 'auto' }}>
            {t('notFoundText')}
          </Typography>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{ justifyContent: 'center' }}
          >
            <Button component={RouterLink} to="/" variant="contained" color="secondary" size="large">
              {t('goHome')}
            </Button>
            <Button
              component={RouterLink}
              to="/menu"
              variant="outlined"
              size="large"
              sx={{ bgcolor: 'background.paper' }}
            >
              {t('exploreMenu')}
            </Button>
          </Stack>
        </Box>
      </Box>
    </Container>
  );
}
