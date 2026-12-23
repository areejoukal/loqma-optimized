// src/components/home/Testimonials.jsx
// قسم «أجواء حول المائدة»: صور أطباق وقيم من مفاتيح why الحالية.
// بلا أسماء أو نجوم أو تقييمات مخترعة.
import { Box, Card, CardContent, Container, Stack, Typography } from '@mui/material';
import { motion, useReducedMotion } from 'framer-motion';
import RestaurantOutlinedIcon from '@mui/icons-material/RestaurantOutlined';
import PriceCheckOutlinedIcon from '@mui/icons-material/PriceCheckOutlined';
import TouchAppOutlinedIcon from '@mui/icons-material/TouchAppOutlined';
import { useAppSettings } from '../../context/AppSettingsContext';
import Reveal from '../common/Reveal';
import SectionTitle from '../common/SectionTitle';

export default function Testimonials() {
  const { t } = useAppSettings();
  const shouldReduceMotion = useReducedMotion();

  const cards = [
    {
      icon: RestaurantOutlinedIcon,
      image: 'lamb-mansaf',
      title: t('why1Title'),
      text: t('why1Text'),
    },
    {
      icon: PriceCheckOutlinedIcon,
      image: 'hummus',
      title: t('why2Title'),
      text: t('why2Text'),
    },
    {
      icon: TouchAppOutlinedIcon,
      image: 'kunafa',
      title: t('why3Title'),
      text: t('why3Text'),
    },
  ];

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.13, delayChildren: 0.05 } },
  };
  const item = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 34 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0.01 : 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <Box sx={{ bgcolor: 'custom.sandSoft', borderBlock: '1px solid', borderColor: 'custom.border', py: { xs: 6, md: 9 } }}>
      <Container maxWidth="lg">
        <Reveal>
          <SectionTitle
            eyebrow={t('whyTitle')}
            title={t('testimonialsTitle')}
            subtitle={t('testimonialsSubtitle')}
            align="center"
          />
        </Reveal>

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
              gap: { xs: 2.5, md: 3.5 },
              alignItems: 'stretch',
            }}
          >
            {cards.map((card, i) => (
              <motion.div key={card.title} variants={item} style={{ height: '100%' }}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    mt: { sm: i === 1 ? 3.5 : 0 },
                    '&:hover': {
                      boxShadow: '0 18px 36px rgba(53,69,47,0.15)',
                      transform: shouldReduceMotion ? 'none' : 'translateY(-5px)',
                    },
                    '&:hover img': { transform: shouldReduceMotion ? 'none' : 'scale(1.06)' },
                  }}
                >
                  <Box
                    sx={{
                      m: 1.5,
                      mb: 0,
                      borderRadius: '999px 999px 20px 20px',
                      overflow: 'hidden',
                      aspectRatio: '4 / 3.1',
                      flexShrink: 0,
                    }}
                  >
                    <Box
                      component="img"
                      src={`/images/products/${card.image}-400.webp`}
                      srcSet={`/images/products/${card.image}-400.webp 400w, /images/products/${card.image}-800.webp 800w`}
                      sizes="(max-width: 600px) 100vw, 360px"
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
                  <CardContent sx={{ flex: 1, pt: 2.5 }}>
                    <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', mb: 1.25 }}>
                      <Box
                        sx={{
                          width: 42,
                          height: 46,
                          flexShrink: 0,
                          borderRadius: '999px 999px 12px 12px',
                          bgcolor: 'custom.accentSoft',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <card.icon sx={{ fontSize: 22, color: 'custom.accentStrong' }} />
                      </Box>
                      <Typography variant="h5" component="h3">{card.title}</Typography>
                    </Stack>
                    <Typography variant="body2" color="textSecondary">
                      {card.text}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
}
