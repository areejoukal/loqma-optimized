// src/components/home/HeroBanner.jsx
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import TouchAppOutlinedIcon from '@mui/icons-material/TouchAppOutlined';
import PriceCheckOutlinedIcon from '@mui/icons-material/PriceCheckOutlined';
import RestaurantOutlinedIcon from '@mui/icons-material/RestaurantOutlined';
import { useAppSettings } from '../../context/AppSettingsContext';
import { ArchPattern, CurveDivider } from '../common/Ornament';

const IVORY = '#FAF6EE';

export default function HeroBanner() {
  const { t, isRtl } = useAppSettings();
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', shouldReduceMotion ? '0%' : '18%']);

  // شارات ثقة صادقة من مفاتيح TrustBar
  const badges = [
    { icon: RestaurantOutlinedIcon, label: t('trustFresh') },
    { icon: PriceCheckOutlinedIcon, label: t('trustSecure') },
    { icon: TouchAppOutlinedIcon, label: t('trustDelivery') },
  ];

  const fadeUp = (delay) => ({
    initial: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: shouldReduceMotion ? 0.01 : 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <Box
      ref={heroRef}
      sx={{
        position: 'relative',
        // ارتفاع محجوز كامل: لا إزاحة تخطيط أثناء تحميل الصورة
        minHeight: { xs: '94svh', sm: '92svh', md: '100svh' },
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        bgcolor: '#22301F',
      }}
    >
      {/* صورة البطل الحالية بنفس srcSet وأولوية التحميل */}
      <motion.div style={{ position: 'absolute', inset: 0, y: bgY, scale: 1.12 }}>
        <motion.img
          src="/images/products/grilled-chicken-1200.webp"
          srcSet="/images/products/grilled-chicken-800.webp 800w, /images/products/grilled-chicken-1200.webp 1200w, /images/products/grilled-chicken-1600.webp 1600w"
          sizes="100vw"
          alt=""
          fetchPriority="high"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
          animate={shouldReduceMotion ? {} : { scale: [1, 1.05, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* تعتيم فوق الصورة لقراءة النص (مقبول تصميميًا) */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to top, rgba(26,36,24,0.92) 0%, rgba(26,36,24,0.55) 52%, rgba(26,36,24,0.38) 100%)',
          zIndex: 1,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: isRtl
            ? 'linear-gradient(to left, rgba(26,36,24,0.55), transparent 62%)'
            : 'linear-gradient(to right, rgba(26,36,24,0.55), transparent 62%)',
          zIndex: 1,
        }}
      />

      {/* أقواس زخرفية خفيفة */}
      <ArchPattern
        color="rgba(250,246,238,0.14)"
        sx={{
          zIndex: 1,
          width: { xs: 300, md: 440 },
          height: { xs: 380, md: 540 },
          bottom: { xs: -170, md: -210 },
          insetInlineEnd: { xs: -130, md: -70 },
        }}
      />

      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          pt: { xs: '104px', md: '140px' },
          pb: { xs: '96px', md: '120px' },
        }}
      >
        <Stack spacing={{ xs: 2.5, md: 3.5 }} sx={{ maxWidth: 700 }}>
          <motion.div {...fadeUp(0.05)}>
            <Stack
              direction="row"
              spacing={1.25}
              sx={{
                alignItems: 'center',
                width: 'fit-content',
                maxWidth: '100%',
                px: 2,
                py: 1,
                borderRadius: '999px',
                border: '1px solid rgba(250,246,238,0.35)',
                backgroundColor: 'rgba(26,36,24,0.42)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <Box
                aria-hidden="true"
                sx={{
                  width: 15,
                  height: 19,
                  border: '2px solid #E8A183',
                  borderBottom: 'none',
                  borderRadius: '999px 999px 3px 3px',
                  flexShrink: 0,
                }}
              />
              <Typography
                variant="overline"
                component="span"
                sx={{ color: IVORY, fontSize: { xs: '12px', md: '13px' } }}
              >
                {t('heroEyebrow')}
              </Typography>
            </Stack>
          </motion.div>

          <motion.div {...fadeUp(0.15)}>
            <Typography
              component="h1"
              sx={{
                color: IVORY,
                fontFamily: (theme) => theme.typography.h1.fontFamily,
                fontSize: { xs: '34px', sm: '44px', md: '60px' },
                fontWeight: 800,
                lineHeight: 1.22,
                letterSpacing: isRtl ? 0 : '-0.02em',
                textWrap: 'balance',
              }}
            >
              {t('heroTitle')}
            </Typography>
          </motion.div>

          <motion.div {...fadeUp(0.25)}>
            <Typography
              sx={{
                color: 'rgba(250,246,238,0.9)',
                fontSize: { xs: '15.5px', md: '18px' },
                lineHeight: 1.85,
                maxWidth: 580,
              }}
            >
              {t('heroSubtitle')}
            </Typography>
          </motion.div>

          <motion.div {...fadeUp(0.35)}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 0.5 }}>
              <Button
                component={RouterLink}
                to="/menu"
                variant="contained"
                color="secondary"
                size="large"
                endIcon={isRtl ? null : <ArrowForwardIcon />}
                startIcon={isRtl ? <ArrowForwardIcon sx={{ transform: 'scaleX(-1)' }} /> : null}
                sx={{ minWidth: { sm: 210 } }}
              >
                {t('heroCta')}
              </Button>
              <Button
                component={RouterLink}
                to="/about"
                variant="outlined"
                size="large"
                sx={{
                  borderColor: 'rgba(250,246,238,0.65)',
                  color: IVORY,
                  backgroundColor: 'rgba(26,36,24,0.25)',
                  backdropFilter: 'blur(6px)',
                  '&:hover': {
                    borderColor: IVORY,
                    backgroundColor: 'rgba(250,246,238,0.14)',
                    color: '#FFFFFF',
                  },
                }}
              >
                {t('heroSecondary')}
              </Button>
            </Stack>
          </motion.div>

          <motion.div {...fadeUp(0.45)}>
            <Stack
              direction="row"
              spacing={1.25}
              sx={{ flexWrap: 'wrap', gap: 1.25, pt: { xs: 1, md: 2 } }}
            >
              {badges.map((b) => (
                <Stack
                  key={b.label}
                  direction="row"
                  spacing={0.75}
                  sx={{
                    alignItems: 'center',
                    px: 1.75,
                    py: 0.9,
                    borderRadius: '999px',
                    backgroundColor: 'rgba(250,246,238,0.13)',
                    border: '1px solid rgba(250,246,238,0.22)',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  <b.icon sx={{ fontSize: 18, color: '#E8A183' }} />
                  <Typography variant="caption" sx={{ color: IVORY, fontWeight: 700, fontSize: '13px' }}>
                    {b.label}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </motion.div>
        </Stack>
      </Container>

      <CurveDivider color="background.default" />
    </Box>
  );
}
