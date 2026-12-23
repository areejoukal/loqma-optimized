// src/components/home/GalleryStrip.jsx
import { Box, Container } from '@mui/material';
import { useAppSettings } from '../../context/AppSettingsContext';
import Reveal from '../common/Reveal';
import SectionTitle from '../common/SectionTitle';

const GALLERY_SLUGS = [
  'hummus', 'grilled-chicken', 'kunafa', 'mutabbal', 'mint-lemonade',
  'kebab', 'lamb-mansaf', 'falafel', 'baklava', 'arabic-coffee',
];
const GALLERY = GALLERY_SLUGS.map((slug) => `/images/products/${slug}-400.webp`);

export default function GalleryStrip() {
  const { t } = useAppSettings();
  const duplicated = [...GALLERY, ...GALLERY];

  return (
    <Box sx={{ py: { xs: 6, md: 9 }, overflow: 'hidden' }}>
      <Container maxWidth="lg">
        <Reveal>
          <SectionTitle
            eyebrow={t('brandName')}
            title={t('galleryTitle')}
            subtitle={t('gallerySubtitle')}
            align="center"
          />
        </Reveal>
      </Container>

      <Box
        sx={{
          position: 'relative',
          width: '100%',
          overflow: 'hidden',
          '&::before, &::after': {
            content: '""',
            position: 'absolute',
            top: 0,
            bottom: 0,
            width: { xs: 36, md: 110 },
            zIndex: 2,
            pointerEvents: 'none',
          },
          '&::before': {
            insetInlineStart: 0,
            background: (theme) =>
              `linear-gradient(to ${theme.direction === 'rtl' ? 'left' : 'right'}, ${theme.palette.background.default}, transparent)`,
          },
          '&::after': {
            insetInlineEnd: 0,
            background: (theme) =>
              `linear-gradient(to ${theme.direction === 'rtl' ? 'right' : 'left'}, ${theme.palette.background.default}, transparent)`,
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: { xs: 2, md: 3 },
            width: 'max-content',
            px: 2,
            animation: 'loqma-marquee 48s linear infinite',
            '@keyframes loqma-marquee': {
              '0%': { transform: 'translateX(0)' },
              '100%': { transform: 'translateX(-50%)' },
            },
            '&:hover': { animationPlayState: 'paused' },
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
          }}
        >
          {duplicated.map((src, i) => {
            const arched = i % 2 === 0;
            return (
              <Box
                key={i}
                aria-hidden={i >= GALLERY.length || undefined}
                sx={{
                  width: { xs: 168, sm: 208, md: 244 },
                  flexShrink: 0,
                  aspectRatio: '4 / 4.7',
                  mt: arched ? 0 : { xs: 3, md: 4.5 },
                  borderRadius: arched
                    ? '999px 999px 24px 24px'
                    : '24px 24px 999px 999px',
                  overflow: 'hidden',
                  position: 'relative',
                  border: '1px solid',
                  borderColor: 'custom.border',
                  boxShadow: '0 10px 26px rgba(53,69,47,0.12)',
                  '&:hover img': { transform: 'scale(1.07)' },
                }}
              >
                <Box
                  component="img"
                  src={src}
                  srcSet={`${src} 400w, ${src.replace('-400.webp', '-800.webp')} 800w`}
                  sizes="(max-width: 600px) 168px, 244px"
                  alt=""
                  loading="lazy"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.6s ease',
                  }}
                />
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
