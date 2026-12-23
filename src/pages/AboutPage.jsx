// src/pages/AboutPage.jsx
import { Box, Button, Card, CardContent, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { useAppSettings } from '../context/AppSettingsContext';
import { products } from '../data/products';
import { categories } from '../data/categories';
import SEO from '../components/seo/SEO';
import Reveal from '../components/common/Reveal';
import SectionTitle from '../components/common/SectionTitle';
import { ArchPattern, DotOrnament, Eyebrow } from '../components/common/Ornament';

const CATEGORY_IMAGE_SLUGS = {
  appetizers: 'hummus',
  'main-dishes': 'grilled-chicken',
  desserts: 'kunafa',
  drinks: 'mint-lemonade',
};

export default function AboutPage() {
  const { t, lang } = useAppSettings();
  const shouldReduceMotion = useReducedMotion();

  // أرقام محسوبة من البيانات الفعلية حتى تبقى صادقة دائمًا
  const availableCount = products.filter((p) => p.available).length;
  const stats = [
    { num: String(availableCount), label: t('aboutStatDishes') },
    { num: String(categories.length), label: t('aboutStatCategories') },
    { num: '100%', label: t('aboutStatFresh') },
    { num: '2026', label: t('aboutStatYear') },
  ];

  return (
    <Box sx={{ pb: { xs: 7, md: 10 } }}>
      <SEO
        title={t('metaAboutTitle')}
        description={t('metaAboutDescription')}
        path="/about"
      />

      {/* بطل الصفحة: لوحة صورة مقوّسة داخل الحاوية */}
      <Container maxWidth="lg" sx={{ pt: { xs: 3.5, md: 5 } }}>
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: { xs: '160px 160px 30px 30px', md: '260px 260px 38px 38px' },
            minHeight: { xs: 440, md: 520 },
            display: 'flex',
            alignItems: 'flex-end',
            bgcolor: 'custom.brandDeep',
            boxShadow: '0 24px 48px rgba(53,69,47,0.18)',
          }}
        >
          <Box
            component="img"
            src="/images/products/lamb-mansaf-1200.webp"
            srcSet="/images/products/lamb-mansaf-800.webp 800w, /images/products/lamb-mansaf-1200.webp 1200w"
            sizes="(max-width: 1200px) 100vw, 1200px"
            alt=""
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to top, rgba(26,36,24,0.92) 0%, rgba(26,36,24,0.45) 55%, rgba(26,36,24,0.18) 100%)',
            }}
          />
          <ArchPattern
            color="rgba(250,246,238,0.12)"
            sx={{ width: 340, height: 430, bottom: -250, insetInlineEnd: -100, zIndex: 1 }}
          />
          <Box
            sx={{
              position: 'relative',
              zIndex: 2,
              px: { xs: 3.5, md: 7 },
              py: { xs: 4.5, md: 6.5 },
              maxWidth: 720,
            }}
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <Eyebrow color="#E8A183" sx={{ mb: 2 }}>{t('heroEyebrow')}</Eyebrow>
              <Typography variant="h1" component="h1" sx={{ color: '#FAF6EE', mb: 2 }}>
                {t('aboutTitle')}
              </Typography>
              <Typography
                sx={{
                  color: 'rgba(250,246,238,0.9)',
                  fontSize: { xs: '15.5px', md: '18px' },
                  lineHeight: 1.85,
                  maxWidth: 560,
                }}
              >
                {t('aboutSubtitle')}
              </Typography>
            </motion.div>
          </Box>
        </Box>
      </Container>

      {/* القصة والإحصاءات */}
      <Container maxWidth="md" sx={{ py: { xs: 6, md: 9 } }}>
        <Reveal>
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <SectionTitle title={t('aboutStoryTitle')} align="center" sx={{ mb: 2.5 }} />
            <Typography variant="subtitle1" component="p" color="textSecondary" sx={{ lineHeight: 2 }}>
              {t('aboutStoryText')}
            </Typography>
          </Box>
        </Reveal>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' },
            gap: { xs: 2, md: 3 },
          }}
        >
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.08 * i}>
              <Box
                sx={{
                  height: '100%',
                  textAlign: 'center',
                  px: 2,
                  pt: 3.5,
                  pb: 3,
                  borderRadius: '999px 999px 24px 24px',
                  bgcolor: i % 2 === 0 ? 'custom.brandSoft' : 'custom.sandSoft',
                  border: '1.5px solid',
                  borderColor: i % 2 === 0 ? 'custom.brandSage' : 'custom.sand',
                }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: '30px', md: '38px' },
                    fontWeight: 800,
                    color: 'primary.main',
                    lineHeight: 1.2,
                    fontFamily: (theme) => theme.typography.h2.fontFamily,
                  }}
                >
                  {s.num}
                </Typography>
                <DotOrnament align="center" sx={{ my: 1.25 }} />
                <Typography variant="body2" color="textSecondary" sx={{ fontWeight: 700 }}>
                  {s.label}
                </Typography>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Container>

      {/* أقسام القائمة بدل قسم فريق مخترع */}
      <Box sx={{ bgcolor: 'custom.sandSoft', borderBlock: '1px solid', borderColor: 'custom.border' }}>
        <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
          <Reveal>
            <SectionTitle
              eyebrow={t('brandName')}
              title={t('categoriesTitle')}
              subtitle={t('categoriesSubtitle')}
              align="center"
            />
          </Reveal>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' },
              gap: { xs: 2.5, md: 3 },
            }}
          >
            {categories.map((cat, i) => (
              <Reveal key={cat.id} delay={0.08 * i}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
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
                      aspectRatio: '4 / 3',
                      flexShrink: 0,
                    }}
                  >
                    <Box
                      component="img"
                      src={`/images/products/${CATEGORY_IMAGE_SLUGS[cat.id]}-400.webp`}
                      srcSet={`/images/products/${CATEGORY_IMAGE_SLUGS[cat.id]}-400.webp 400w, /images/products/${CATEGORY_IMAGE_SLUGS[cat.id]}-800.webp 800w`}
                      sizes="(max-width: 600px) 100vw, 300px"
                      alt=""
                      loading="lazy"
                      sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                    />
                  </Box>
                  <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="h5" component="h3" sx={{ mb: 1 }}>
                      {t(cat.nameKey)}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ flex: 1, mb: 2 }}>
                      {cat.description[lang]}
                    </Typography>
                    <Button
                      component={RouterLink}
                      to={`/menu?category=${cat.id}`}
                      variant="outlined"
                      size="small"
                      endIcon={lang === 'ar' ? null : <ArrowOutwardIcon />}
                      startIcon={lang === 'ar' ? <ArrowOutwardIcon sx={{ transform: 'scaleX(-1)' }} /> : null}
                      sx={{ alignSelf: 'flex-start' }}
                    >
                      {t('exploreMenu')}
                    </Button>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </Box>

          <Reveal delay={0.15}>
            <Stack sx={{ alignItems: 'center', mt: 5 }}>
              <Button component={RouterLink} to="/menu" variant="contained" color="secondary" size="large">
                {t('viewAllMenu')}
              </Button>
            </Stack>
          </Reveal>
        </Container>
      </Box>
    </Box>
  );
}
