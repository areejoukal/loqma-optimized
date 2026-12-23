// src/pages/HomePage.jsx
import { Box, Button, Container } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import { useAppSettings } from '../context/AppSettingsContext';
import { products } from '../data/products';
import ProductGrid from '../components/menu/ProductGrid';
import SectionTitle from '../components/common/SectionTitle';
import Reveal from '../components/common/Reveal';
import SEO from '../components/seo/SEO';
import { organizationSchema, websiteSchema } from '../utils/structuredData';

import HeroBanner from '../components/home/HeroBanner';
import TrustBar from '../components/home/TrustBar';
import HowItWorks from '../components/home/HowItWorks';
import CategoriesGrid from '../components/home/CategoriesGrid';
import PromoBanner from '../components/home/PromoBanner';
import GalleryStrip from '../components/home/GalleryStrip';
import Testimonials from '../components/home/Testimonials';

export default function HomePage() {
  const { t, isRtl } = useAppSettings();

  const featured = products.filter((p) => p.featured && p.available).slice(0, 4);
  const featuredIds = new Set(featured.map((p) => p.id));
  // الأكثر طلبًا دون تكرار بطاقات قسم المميزة
  const popular = products
    .filter((p) => p.isPopular && p.available && !featuredIds.has(p.id))
    .slice(0, 4);

  return (
    <Box>
      <SEO
        title={t('metaHomeTitle')}
        description={t('metaHomeDescription')}
        path="/"
        jsonLd={[organizationSchema, websiteSchema]}
      />

      <HeroBanner />
      <TrustBar />
      <CategoriesGrid />

      <Box sx={{ bgcolor: 'custom.brandSubtle', borderBlock: '1px solid', borderColor: 'custom.border' }}>
        <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
          <Reveal>
            <SectionTitle
              eyebrow={t('navMenu')}
              title={t('featuredTitle')}
              subtitle={t('featuredSubtitle')}
            />
          </Reveal>
          <ProductGrid products={featured} />
          <Reveal delay={0.15}>
            <Box sx={{ textAlign: 'center', mt: 5 }}>
              <Button
                component={RouterLink}
                to="/menu"
                variant="outlined"
                size="large"
                endIcon={isRtl ? null : <ArrowForwardIcon />}
                startIcon={isRtl ? <ArrowForwardIcon sx={{ transform: 'scaleX(-1)' }} /> : null}
                sx={{ bgcolor: 'background.paper' }}
              >
                {t('viewAllMenu')}
              </Button>
            </Box>
          </Reveal>
        </Container>
      </Box>

      <PromoBanner />
      <HowItWorks />

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
        <Reveal>
          <SectionTitle
            eyebrow={t('navMenu')}
            title={t('popularTitle')}
            subtitle={t('popularSubtitle')}
          />
        </Reveal>
        <ProductGrid products={popular} />
      </Container>

      <GalleryStrip />
      {/* «أجواء حول المائدة» يحمل قيم why بصريًا (بديل الآراء المخترعة وقسم Why المكرر) */}
      <Testimonials />
    </Box>
  );
}
