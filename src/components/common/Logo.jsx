// src/components/common/Logo.jsx
import { Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useAppSettings } from '../../context/AppSettingsContext';

export default function Logo({ height = 44, forceWhite = false, sx = {} }) {
  const { t, lang, mode } = useAppSettings();

  const logoSrc = lang === 'ar'
    ? '/images/branding/logo-ar.png'
    : '/images/branding/logo-en.png';
  const shouldInvert = forceWhite || mode === 'dark';

  return (
    <Box
      component={RouterLink}
      to="/"
      aria-label={t('brandName')}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        textDecoration: 'none',
        flexShrink: 0,
        minHeight: 44,
        borderRadius: '14px',
        ...sx,
      }}
    >
      <Box
        component="img"
        src={logoSrc}
        alt={t('brandName')}
        width={512}
        height={459}
        sx={{
          height: { xs: Math.round(height * 0.88), md: height },
          width: 'auto',
          aspectRatio: '512 / 459',
          display: 'block',
          filter: shouldInvert ? 'brightness(0) invert(1)' : 'none',
          transition: 'filter 0.3s ease',
        }}
      />
    </Box>
  );
}
