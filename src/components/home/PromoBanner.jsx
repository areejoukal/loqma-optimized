// src/components/home/PromoBanner.jsx
// بانر عرض بلون غابي مسطح مع أقواس زخرفية وكود خصم بصري (تذكرة).
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import { useAppSettings } from '../../context/AppSettingsContext';
import Reveal from '../common/Reveal';
import { ArchPattern } from '../common/Ornament';

export default function PromoBanner() {
  const { t } = useAppSettings();

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Reveal>
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            bgcolor: 'custom.brandDeep',
            borderRadius: { xs: '28px', md: '36px' },
            px: { xs: 3.5, md: 7 },
            py: { xs: 4.5, md: 6.5 },
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'flex-start', md: 'center' },
            justifyContent: 'space-between',
            gap: { xs: 3, md: 5 },
          }}
        >
          <ArchPattern
            color="rgba(250,246,238,0.13)"
            sx={{ width: 360, height: 450, top: -210, insetInlineEnd: -60 }}
          />
          {/* نقاط زخرفية */}
          <Stack
            aria-hidden="true"
            direction="row"
            spacing={1}
            sx={{ position: 'absolute', bottom: 26, insetInlineStart: { xs: 28, md: 56 } }}
          >
            {['#E8A183', '#8FA37F', '#E9DCC8'].map((c) => (
              <Box key={c} sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: c }} />
            ))}
          </Stack>

          <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 560 }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 1.5 }}>
              <LocalOfferOutlinedIcon sx={{ color: '#E8A183', fontSize: 22 }} />
              <Typography variant="overline" component="span" sx={{ color: '#E8A183' }}>
                LOQMA10
              </Typography>
            </Stack>
            <Typography
              variant="h2"
              component="h2"
              sx={{ color: '#FAF6EE', mb: 1.25, fontSize: { xs: '27px', md: '38px' } }}
            >
              {t('promoTitle')}
            </Typography>
            <Typography sx={{ color: 'rgba(250,246,238,0.85)', fontSize: { xs: '15px', md: '16.5px' }, lineHeight: 1.8 }}>
              {t('promoSubtitle')}
            </Typography>
          </Box>

          <Stack
            spacing={2}
            sx={{ position: 'relative', zIndex: 1, alignItems: { xs: 'stretch', md: 'center' }, width: { xs: '100%', md: 'auto' } }}
          >
            {/* تذكرة الكود */}
            <Box
              aria-hidden="true"
              sx={{
                border: '1.5px dashed rgba(232,161,131,0.8)',
                borderRadius: '16px',
                px: 3.5,
                py: 1.5,
                textAlign: 'center',
                bgcolor: 'rgba(185,95,67,0.14)',
              }}
            >
              <Typography
                dir="ltr"
                sx={{
                  color: '#FAF6EE',
                  fontWeight: 800,
                  fontSize: '22px',
                  letterSpacing: '0.18em',
                  fontFamily: '"Inter", sans-serif',
                }}
              >
                LOQMA10
              </Typography>
            </Box>
            <Button
              component={RouterLink}
              to="/menu"
              variant="contained"
              color="secondary"
              size="large"
              sx={{ minWidth: { md: 200 } }}
            >
              {t('exploreMenu')}
            </Button>
          </Stack>
        </Box>
      </Reveal>
    </Container>
  );
}
