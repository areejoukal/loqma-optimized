// src/pages/WishlistPage.jsx
import { useNavigate } from 'react-router-dom';
import { Chip, Container } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useAppSettings } from '../context/AppSettingsContext';
import { useWishlist } from '../context/WishlistContext';
import ProductGrid from '../components/menu/ProductGrid';
import EmptyState from '../components/common/EmptyState';
import SEO from '../components/seo/SEO';
import Reveal from '../components/common/Reveal';
import PageHeader from '../components/common/PageHeader';

export default function WishlistPage() {
  const { t } = useAppSettings();
  const { items, count } = useWishlist();
  const navigate = useNavigate();

  if (count === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <SEO title={t('metaWishlistTitle')} description={t('metaWishlistDescription')} path="/wishlist" noindex />
        <EmptyState
          title={t('wishlistEmpty')}
          text={t('wishlistEmptyText')}
          actionLabel={t('exploreMenu')}
          onAction={() => navigate('/menu')}
          icon={FavoriteBorderIcon}
        />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3.5, md: 5 }, pb: { xs: 7, md: 10 } }}>
      <SEO title={t('metaWishlistTitle')} description={t('metaWishlistDescription')} path="/wishlist" noindex />
      <Reveal>
        <PageHeader eyebrow={t('brandName')} title={t('wishlistTitle')}>
          <Chip
            label={t('productsCount', count)}
            color="primary"
            sx={{ mt: 2.5, fontWeight: 800, height: 36 }}
          />
        </PageHeader>
      </Reveal>
      <ProductGrid products={items} />
    </Container>
  );
}
