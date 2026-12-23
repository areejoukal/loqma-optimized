// src/pages/MenuPage.jsx
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Box, Button, Chip, Container, Stack, Typography } from '@mui/material';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { useAppSettings } from '../context/AppSettingsContext';
import { products as allProducts } from '../data/products';
import ProductGrid from '../components/menu/ProductGrid';
import ProductFilters from '../components/menu/ProductFilters';
import EmptyState from '../components/common/EmptyState';
import Reveal from '../components/common/Reveal';
import PageHeader from '../components/common/PageHeader';
import SEO from '../components/seo/SEO';

export default function MenuPage() {
  const { t } = useAppSettings();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');

  const category = searchParams.get('category') || 'all';

  const handleCategoryChange = (newCat) => {
    if (newCat === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: newCat });
    }
  };

  const handleReset = () => {
    setSearch('');
    setSearchParams({});
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allProducts.filter((p) => {
      if (!p.available) return false;
      if (category !== 'all' && p.categoryId !== category) return false;
      if (!q) return true;
      // البحث بالعربية والإنجليزية معًا مهما كانت لغة الواجهة
      const haystack = [p.name.ar, p.name.en, p.description.ar, p.description.en]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [search, category]);

  const totalAvailable = useMemo(
    () => allProducts.filter((p) => p.available).length,
    []
  );

  const isFiltering = Boolean(search) || category !== 'all';

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3.5, md: 5 }, pb: { xs: 7, md: 10 } }}>
      <SEO
        title={t('metaMenuTitle')}
        description={t('metaMenuDescription')}
        path="/menu"
      />

      <Reveal>
        <PageHeader
          eyebrow={t('heroEyebrow')}
          title={t('menuTitle')}
          subtitle={t('menuSubtitle')}
          sx={{ mb: { xs: 3, md: 4 } }}
        >
          <Chip
            label={t('productsCount', totalAvailable)}
            color="primary"
            sx={{ mt: 2.5, fontWeight: 800, height: 36 }}
          />
        </PageHeader>
      </Reveal>

      {/* بحث وتصفية لاصقة أسفل شريط التنقل */}
      <Box
        sx={{
          position: 'sticky',
          top: { xs: 63, md: 75 },
          zIndex: 20,
          borderRadius: { xs: '0 0 22px 22px', md: '0 0 26px 26px' },
          mx: { xs: -2, sm: -3 },
          px: { xs: 4, sm: 5.5, md: 6 },
          border: '1px solid',
          borderColor: 'custom.border',
          bgcolor: 'custom.navGlass',
          backdropFilter: 'blur(14px) saturate(1.2)',
          WebkitBackdropFilter: 'blur(14px) saturate(1.2)',
          boxShadow: '0 12px 32px rgba(53,69,47,0.10)',
          py: { xs: 2, md: 2.5 },
          mb: 3.5,
        }}
      >
        <ProductFilters
          search={search}
          onSearch={setSearch}
          category={category}
          onCategory={handleCategoryChange}
        />
      </Box>

      <Stack
        direction="row"
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
          flexWrap: 'wrap',
          gap: 1,
        }}
      >
        <Typography variant="body2" color="textSecondary" aria-live="polite" sx={{ fontWeight: 600 }}>
          {isFiltering
            ? t('showingResults', filtered.length, totalAvailable)
            : t('productsCount', filtered.length)}
        </Typography>
        {isFiltering && (
          <Button
            variant="text"
            size="small"
            startIcon={<RestartAltIcon />}
            onClick={handleReset}
          >
            {t('resetFilters')}
          </Button>
        )}
      </Stack>

      {filtered.length === 0 ? (
        <EmptyState
          title={t('noResults')}
          text={t('noResultsText')}
          actionLabel={t('resetFilters')}
          onAction={handleReset}
        />
      ) : (
        <ProductGrid products={filtered} searchQuery={search} gridKey={`${category}-${search}`} />
      )}
    </Container>
  );
}
