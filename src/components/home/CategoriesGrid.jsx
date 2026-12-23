// src/components/home/CategoriesGrid.jsx
import { Box, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { useAppSettings } from '../../context/AppSettingsContext';
import { categories } from '../../data/categories';
import Reveal from '../common/Reveal';
import SectionTitle from '../common/SectionTitle';

const CATEGORY_IMAGE_SLUGS = {
  appetizers: 'hummus',
  'main-dishes': 'grilled-chicken',
  desserts: 'kunafa',
  drinks: 'mint-lemonade',
};

export default function CategoriesGrid() {
  const { t, lang } = useAppSettings();
  const shouldReduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.1, delayChildren: 0.05 } },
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
        <SectionTitle
          eyebrow={t('brandName')}
          title={t('categoriesTitle')}
          subtitle={t('categoriesSubtitle')}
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
            gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' },
            gap: { xs: 2, sm: 2.5, md: 3 },
          }}
        >
          {categories.map((cat, i) => (
            <motion.div key={cat.id} variants={item} style={{ height: '100%' }}>
              <Box
                component={RouterLink}
                to={`/menu?category=${cat.id}`}
                aria-label={t(cat.nameKey)}
                sx={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  // بطاقة بقوس عربي: قمة نصف دائرية
                  borderRadius: { xs: '110px 110px 22px 22px', md: '150px 150px 26px 26px' },
                  overflow: 'hidden',
                  textDecoration: 'none',
                  bgcolor: 'custom.sandSoft',
                  border: '1px solid',
                  borderColor: 'custom.border',
                  boxShadow: '0 2px 10px rgba(53,69,47,0.07)',
                  transition: 'transform 0.4s ease, box-shadow 0.4s ease',
                  // إزاحة متناوبة خفيفة على سطح المكتب لإيقاع تحريري
                  mt: { md: i % 2 === 1 ? 4 : 0 },
                  '&:hover': {
                    transform: shouldReduceMotion ? 'none' : 'translateY(-6px)',
                    boxShadow: '0 18px 36px rgba(53,69,47,0.16)',
                  },
                  '&:hover img': { transform: shouldReduceMotion ? 'none' : 'scale(1.07)' },
                  '&:hover .cat-arrow': {
                    backgroundColor: 'custom.accentStrong',
                    color: '#FFFFFF',
                  },
                }}
              >
                <Box sx={{ position: 'relative', aspectRatio: { xs: '4 / 4.6', md: '4 / 4.8' }, overflow: 'hidden', flexShrink: 0 }}>
                  <Box
                    component="img"
                    src={`/images/products/${CATEGORY_IMAGE_SLUGS[cat.id]}-400.webp`}
                    srcSet={`/images/products/${CATEGORY_IMAGE_SLUGS[cat.id]}-400.webp 400w, /images/products/${CATEGORY_IMAGE_SLUGS[cat.id]}-800.webp 800w`}
                    sizes="(max-width: 900px) 50vw, 300px"
                    alt=""
                    loading="lazy"
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.6s ease',
                    }}
                  />
                  <Box
                    aria-hidden="true"
                    sx={{
                      position: 'absolute',
                      inset: 10,
                      border: '1.5px solid rgba(250,246,238,0.55)',
                      borderRadius: { xs: '100px 100px 16px 16px', md: '140px 140px 18px 18px' },
                      pointerEvents: 'none',
                    }}
                  />
                </Box>

                <Stack spacing={0.75} sx={{ p: { xs: 2, md: 2.5 }, flex: 1 }}>
                  <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
                    <Typography
                      sx={{
                        color: 'text.primary',
                        fontWeight: 800,
                        fontSize: { xs: '15px', sm: '17px', md: '18px' },
                        lineHeight: 1.4,
                      }}
                    >
                      {t(cat.nameKey)}
                    </Typography>
                    <Box
                      className="cat-arrow"
                      aria-hidden="true"
                      sx={{
                        width: 34,
                        height: 34,
                        flexShrink: 0,
                        borderRadius: '50%',
                        bgcolor: 'custom.brandSoft',
                        color: 'primary.main',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background-color 0.3s ease, color 0.3s ease',
                      }}
                    >
                      <ArrowOutwardIcon sx={{ fontSize: 18, transform: lang === 'ar' ? 'scaleX(-1)' : undefined }} />
                    </Box>
                  </Stack>
                  <Typography
                    variant="body2"
                    color="textSecondary"
                    sx={{
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      fontSize: { xs: '12.5px', md: '13.5px' },
                    }}
                  >
                    {cat.description[lang]}
                  </Typography>
                </Stack>
              </Box>
            </motion.div>
          ))}
        </Box>
      </motion.div>
    </Container>
  );
}
