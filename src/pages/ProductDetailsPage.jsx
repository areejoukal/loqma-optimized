// src/pages/ProductDetailsPage.jsx
import { useState } from 'react';
import { useParams, Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  Box, Button, Checkbox, Chip, Container, FormControl, FormControlLabel,
  FormGroup, Radio, RadioGroup, Stack, Typography,
} from '@mui/material';
import { motion, useReducedMotion } from 'framer-motion';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import { useAppSettings } from '../context/AppSettingsContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';
import { useCartDrawer } from '../context/CartDrawerContext';
import {
  getProductBySlug, products, getPriceWithOptions,
  getSizeOptions, getExtraOptions, getDefaultSizeOption, productImageSrcSet,
} from '../data/products';
import { SITE_URL } from '../config/site';
import { formatPrice } from '../utils/formatPrice';
import QuantityControl from '../components/common/QuantityControl';
import EmptyState from '../components/common/EmptyState';
import ProductGrid from '../components/menu/ProductGrid';
import SEO from '../components/seo/SEO';
import Reveal from '../components/common/Reveal';
import SectionTitle from '../components/common/SectionTitle';
import { DotOrnament } from '../components/common/Ornament';
import { breadcrumbSchema, productSchema } from '../utils/structuredData';

const COMPLEMENTARY = {
  appetizers: ['main-dishes', 'drinks'],
  'main-dishes': ['appetizers', 'desserts'],
  desserts: ['drinks'],
  drinks: ['desserts'],
};

// بطاقة اختيار (حجم/إضافة): حدّ واضح وحالة مختارة مميزة
function optionCardSx(selected) {
  return {
    m: 0,
    width: '100%',
    minHeight: 58,
    px: 1.5,
    py: 0.75,
    borderRadius: '18px',
    border: '1.5px solid',
    borderColor: selected ? 'primary.main' : 'custom.border',
    bgcolor: selected ? 'custom.brandSoft' : 'background.paper',
    boxShadow: selected ? '0 8px 20px rgba(53,69,47,0.12)' : 'none',
    transition: 'all 0.22s ease',
    cursor: 'pointer',
    '&:hover': { borderColor: 'custom.brandMoss' },
    '& .MuiFormControlLabel-label': { flex: 1, minWidth: 0 },
  };
}

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const { t, lang, isRtl } = useAppSettings();
  const { addItem } = useCart();
  const { showToast } = useToast();
  const { isWishlisted, toggle: toggleWish } = useWishlist();
  const { openDrawer } = useCartDrawer();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const product = getProductBySlug(slug);
  const sizeOptions = product ? getSizeOptions(product) : [];
  const extraOptions = product ? getExtraOptions(product) : [];
  const [selectedSize, setSelectedSize] = useState(
    () => (product ? getDefaultSizeOption(product)?.id ?? null : null),
  );
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [qty, setQty] = useState(1);

  const toggleExtra = (id) => {
    setSelectedExtras((prev) => (prev.includes(id)
      ? prev.filter((x) => x !== id)
      : [...prev, id]));
  };

  const related = product
    ? products
      .filter((p) => p.categoryId === product.categoryId && p.id !== product.id && p.available)
      .slice(0, 4)
    : [];

  const crossSell = product
    ? products
      .filter((p) => (COMPLEMENTARY[product.categoryId] || []).includes(p.categoryId) && p.available)
      .slice(0, 4)
    : [];

  if (!product) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <SEO title={t('metaProductNotFoundTitle')} description={t('metaProductNotFoundDescription')} path={`/menu/${slug}`} noindex />
        <EmptyState
          title={t('productNotFound')}
          text={t('productNotFoundText')}
          actionLabel={t('backToMenu')}
          onAction={() => navigate('/menu')}
        />
      </Container>
    );
  }

  const currentPrice = getPriceWithOptions(product, selectedSize, selectedExtras);
  const wished = isWishlisted(product.id);

  const handleAdd = () => {
    addItem(product.id, qty, { sizeOptionId: selectedSize, extraOptionIds: selectedExtras });
    showToast(t('addedToCart'));
    setQty(1);
    setTimeout(() => openDrawer(), 250);
  };

  const fade = (delay = 0) => ({
    initial: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: shouldReduceMotion ? 0.01 : 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3.5, md: 5 }, pb: { xs: 15, md: 9 } }}>
      <SEO
        title={product.name[lang]}
        description={t('metaProductDescription', product.name[lang], product.description[lang])}
        path={`/menu/${product.slug}`}
        image={`${SITE_URL}/images/products/${product.slug}-1200.webp`}
        imageAlt={product.alt[lang]}
        type="product"
        jsonLd={[
          productSchema(product, lang),
          breadcrumbSchema([
            { name: t('navHome'), path: '/' },
            { name: t('navMenu'), path: '/menu' },
            { name: product.name[lang], path: `/menu/${product.slug}` },
          ]),
        ]}
      />

      <Button
        component={RouterLink}
        to="/menu"
        variant="outlined"
        startIcon={<ArrowBackIcon sx={{ transform: isRtl ? 'scaleX(-1)' : undefined }} />}
        sx={{ mb: { xs: 3, md: 4 }, bgcolor: 'background.paper' }}
      >
        {t('backToMenu')}
      </Button>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 1fr)' },
          gap: { xs: 3.5, md: 6 },
          alignItems: 'start',
        }}
      >
        {/* الصورة بقوس كبير، لاصقة على سطح المكتب */}
        <motion.div {...fade(0)}>
          <Box sx={{ position: { md: 'sticky' }, top: { md: 104 } }}>
            <Box
              sx={{
                position: 'relative',
                borderRadius: { xs: '160px 160px 28px 28px', md: '230px 230px 34px 34px' },
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'custom.border',
                boxShadow: '0 24px 48px rgba(53,69,47,0.16)',
                bgcolor: 'custom.sandSoft',
              }}
            >
              <Box
                component="img"
                src={product.image}
                srcSet={productImageSrcSet(product)}
                sizes="(max-width: 900px) 100vw, 600px"
                alt={product.alt[lang]}
                sx={{
                  width: '100%',
                  aspectRatio: { xs: '4 / 3.2', md: '4 / 4.4' },
                  objectFit: 'cover',
                  filter: product.available ? 'none' : 'grayscale(0.55)',
                }}
              />
              <Box
                aria-hidden="true"
                sx={{
                  position: 'absolute',
                  inset: 14,
                  border: '1.5px solid rgba(250,246,238,0.5)',
                  borderRadius: { xs: '150px 150px 20px 20px', md: '215px 215px 26px 26px' },
                  pointerEvents: 'none',
                }}
              />
              {product.isPopular && product.available && (
                <Chip
                  label={t('popular')}
                  color="secondary"
                  sx={{
                    position: 'absolute',
                    bottom: 20,
                    insetInlineStart: 20,
                    fontWeight: 800,
                    height: 36,
                    boxShadow: '0 8px 20px rgba(158,77,53,0.4)',
                  }}
                />
              )}
            </Box>
          </Box>
        </motion.div>

        <motion.div {...fade(0.1)}>
          <Box>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap', gap: 1, mb: 2 }}>
              <Chip
                label={product.available ? t('available') : t('outOfStock')}
                color={product.available ? 'success' : 'error'}
                variant="outlined"
                sx={{ fontWeight: 800, height: 34 }}
              />
              <Button
                onClick={() => toggleWish(product.id)}
                aria-pressed={wished}
                startIcon={wished ? <FavoriteIcon sx={{ color: '#B42318' }} /> : <FavoriteBorderIcon />}
                variant="outlined"
                size="small"
                sx={{
                  bgcolor: wished ? 'custom.accentSoft' : 'background.paper',
                  borderColor: wished ? 'custom.accent' : 'custom.border',
                  color: wished ? 'custom.accentStrong' : 'text.secondary',
                }}
              >
                {wished ? t('removeFromWishlist') : t('addToWishlist')}
              </Button>
            </Stack>

            <Typography variant="h1" component="h1" sx={{ mb: 1.5 }}>
              {product.name[lang]}
            </Typography>
            <DotOrnament sx={{ mb: 2.5 }} />
            <Typography variant="subtitle1" component="p" color="textSecondary" sx={{ mb: 3.5, maxWidth: 560 }}>
              {product.description[lang]}
            </Typography>

            {/* السعر الحالي في لوحة رملية */}
            <Stack
              direction="row"
              sx={{
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
                bgcolor: 'custom.sandSoft',
                border: '1px solid',
                borderColor: 'custom.sand',
                borderRadius: '22px',
                px: 3,
                py: 2,
                mb: 4,
              }}
            >
              <Typography variant="body2" color="textSecondary" sx={{ fontWeight: 700 }}>
                {t('price')}
              </Typography>
              <Typography
                aria-live="polite"
                sx={{ fontSize: { xs: '30px', md: '36px' }, fontWeight: 800, color: 'primary.main', lineHeight: 1.2 }}
              >
                {formatPrice(currentPrice, lang)}
              </Typography>
            </Stack>

            {sizeOptions.length > 0 && (
              <Box sx={{ mb: 3.5 }}>
                <Typography variant="h5" component="h2" sx={{ mb: 1.75 }}>{t('selectSize')}</Typography>
                <FormControl sx={{ width: '100%' }}>
                  <RadioGroup
                    value={selectedSize ?? ''}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
                      gap: 1.5,
                    }}
                  >
                    {sizeOptions.map((opt) => {
                      const selected = selectedSize === opt.id;
                      return (
                        <FormControlLabel
                          key={opt.id}
                          value={opt.id}
                          control={<Radio />}
                          sx={optionCardSx(selected)}
                          label={(
                            <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
                              <Typography sx={{ fontWeight: selected ? 800 : 600 }}>{opt.name[lang]}</Typography>
                              {opt.priceDelta > 0 && (
                                <Typography sx={{ color: 'custom.accentStrong', fontWeight: 800, whiteSpace: 'nowrap' }}>
                                  +{formatPrice(opt.priceDelta, lang)}
                                </Typography>
                              )}
                              {selected && <CheckCircleIcon sx={{ color: 'primary.main', fontSize: 20 }} />}
                            </Stack>
                          )}
                        />
                      );
                    })}
                  </RadioGroup>
                </FormControl>
              </Box>
            )}

            {extraOptions.length > 0 && (
              <Box sx={{ mb: 3.5 }}>
                <Typography variant="h5" component="h2" sx={{ mb: 1.75 }}>{t('selectExtras')}</Typography>
                <FormGroup
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
                    gap: 1.5,
                  }}
                >
                  {extraOptions.map((opt) => {
                    const selected = selectedExtras.includes(opt.id);
                    return (
                      <FormControlLabel
                        key={opt.id}
                        sx={optionCardSx(selected)}
                        control={(
                          <Checkbox
                            checked={selected}
                            onChange={() => toggleExtra(opt.id)}
                          />
                        )}
                        label={(
                          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
                            <Typography sx={{ fontWeight: selected ? 800 : 600 }}>{opt.name[lang]}</Typography>
                            {opt.priceDelta > 0 && (
                              <Typography sx={{ color: 'custom.accentStrong', fontWeight: 800, whiteSpace: 'nowrap' }}>
                                +{formatPrice(opt.priceDelta, lang)}
                              </Typography>
                            )}
                          </Stack>
                        )}
                      />
                    );
                  })}
                </FormGroup>
              </Box>
            )}

            <Box aria-hidden="true" sx={{ borderTop: '1.5px dashed', borderColor: 'custom.sand', mb: 3.5 }} />

            {product.available ? (
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{ alignItems: { sm: 'center' } }}
              >
                <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                  <Typography variant="body2" color="textSecondary" sx={{ fontWeight: 700 }}>
                    {t('selectQuantity')}
                  </Typography>
                  <QuantityControl
                    value={qty}
                    onIncrement={() => setQty((q) => Math.min(99, q + 1))}
                    onDecrement={() => setQty((q) => Math.max(1, q - 1))}
                  />
                </Stack>
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  startIcon={<AddShoppingCartIcon />}
                  onClick={handleAdd}
                  sx={{ flex: { sm: 1 }, minWidth: { sm: 220 } }}
                >
                  {t('addToCart')}
                </Button>
              </Stack>
            ) : (
              <Chip label={t('outOfStock')} color="error" sx={{ height: 40, fontWeight: 800 }} />
            )}
          </Box>
        </motion.div>
      </Box>

      {crossSell.length > 0 && (
        <Box sx={{ mt: { xs: 8, md: 11 } }}>
          <Reveal>
            <SectionTitle title={t('crossSellTitle')} subtitle={t('crossSellSubtitle')} />
          </Reveal>
          <ProductGrid products={crossSell} />
        </Box>
      )}

      {related.length > 0 && (
        <Box sx={{ mt: { xs: 8, md: 11 } }}>
          <Reveal>
            <SectionTitle title={t('relatedProducts')} />
          </Reveal>
          <ProductGrid products={related} />
        </Box>
      )}

      {/* شريط إضافة لاصق على الجوال */}
      {product.available && (
        <Box
          sx={{
            display: { xs: 'flex', md: 'none' },
            position: 'fixed',
            bottom: 0,
            insetInline: 0,
            zIndex: 30,
            bgcolor: 'custom.navGlass',
            backdropFilter: 'blur(14px) saturate(1.2)',
            WebkitBackdropFilter: 'blur(14px) saturate(1.2)',
            borderTop: '1px solid',
            borderColor: 'custom.border',
            borderStartStartRadius: 24,
            borderStartEndRadius: 24,
            boxShadow: '0 -12px 32px rgba(53,69,47,0.16)',
            px: 2.5,
            pt: 2,
            pb: 'calc(16px + env(safe-area-inset-bottom))',
            gap: 2,
            alignItems: 'center',
          }}
        >
          <Box sx={{ flexShrink: 0 }}>
            <Typography variant="caption" color="textSecondary" sx={{ display: 'block', lineHeight: 1.3 }}>
              {t('total')}
            </Typography>
            <Typography sx={{ fontWeight: 800, color: 'primary.main', fontSize: '20px', lineHeight: 1.3 }}>
              {formatPrice(currentPrice * qty, lang)}
            </Typography>
          </Box>
          <Button
            variant="contained"
            color="secondary"
            size="large"
            fullWidth
            startIcon={<AddShoppingCartIcon />}
            onClick={handleAdd}
          >
            {t('addToCart')}
          </Button>
        </Box>
      )}
    </Container>
  );
}
