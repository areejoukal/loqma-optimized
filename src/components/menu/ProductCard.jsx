// src/components/menu/ProductCard.jsx
import { useState } from 'react';
import { Box, Button, Card, CardContent, Chip, IconButton, Stack, Typography } from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import { Link as RouterLink } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

import { useAppSettings } from '../../context/AppSettingsContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCartDrawer } from '../../context/CartDrawerContext';
import { formatPrice } from '../../utils/formatPrice';
import { productImageSrcSet } from '../../data/products';
import QuickViewModal from './QuickViewModal';

function highlight(text, query) {
  if (!query) return text;
  const q = query.trim();
  if (!q) return text;
  const parts = text.split(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));
  return parts.map((part, i) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <Box
        key={i}
        component="mark"
        sx={{ bgcolor: 'custom.accentSoft', color: 'custom.accentStrong', borderRadius: '4px', px: 0.25 }}
      >
        {part}
      </Box>
    ) : (
      part
    )
  );
}

export default function ProductCard({ product, searchQuery = '' }) {
  const { lang, t } = useAppSettings();
  const { addItem } = useCart();
  const { showToast } = useToast();
  const { isWishlisted, toggle: toggleWish } = useWishlist();
  const { openDrawer } = useCartDrawer();
  const shouldReduceMotion = useReducedMotion();
  const [quickOpen, setQuickOpen] = useState(false);
  const [pulse, setPulse] = useState(false);

  const name = product.name[lang];
  const desc = product.description[lang];
  const alt = product.alt[lang];
  const wished = isWishlisted(product.id);

  const handleAdd = () => {
    addItem(product.id, 1);
    showToast(t('addedToCart'));
    setPulse(true);
    setTimeout(() => setPulse(false), 600);
    setTimeout(() => openDrawer(), 250);
  };

  return (
    <>
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          '&:hover': {
            boxShadow: '0 18px 36px rgba(53,69,47,0.15), 0 6px 14px rgba(185,95,67,0.10)',
            transform: shouldReduceMotion ? 'none' : 'translateY(-6px)',
            borderColor: 'custom.sandDeep',
          },
          '&:hover .product-img': { transform: shouldReduceMotion ? 'none' : 'scale(1.07)' },
        }}
      >
        {/* صورة داخل إطار مقوّس */}
        <Box sx={{ position: 'relative', p: 1.5, pb: 0 }}>
          <Box
            component={RouterLink}
            to={`/menu/${product.slug}`}
            aria-label={name}
            sx={{
              display: 'block',
              aspectRatio: '4 / 3.15',
              bgcolor: 'custom.sandSoft',
              overflow: 'hidden',
              borderRadius: '999px 999px 20px 20px',
            }}
          >
            <Box
              component="img"
              className="product-img"
              src={product.image}
              srcSet={productImageSrcSet(product, [400, 800])}
              sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 300px"
              alt={alt}
              loading="lazy"
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.6s ease',
                filter: product.available ? 'none' : 'grayscale(0.55)',
              }}
            />
          </Box>

          {/* شارات */}
          <Stack
            spacing={0.75}
            sx={{ position: 'absolute', top: 22, insetInlineStart: 22, alignItems: 'flex-start' }}
          >
            {product.isPopular && product.available && (
              <Chip
                label={t('popular')}
                color="secondary"
                size="small"
                sx={{ fontWeight: 800, boxShadow: '0 6px 16px rgba(158,77,53,0.35)' }}
              />
            )}
            {!product.available && (
              <Chip label={t('outOfStock')} color="error" size="small" sx={{ fontWeight: 800 }} />
            )}
          </Stack>

          {/* زر المفضلة */}
          <IconButton
            onClick={() => toggleWish(product.id)}
            aria-label={wished ? t('removeFromWishlist') : t('addToWishlist')}
            aria-pressed={wished}
            sx={{
              position: 'absolute',
              top: 18,
              insetInlineEnd: 18,
              bgcolor: 'rgba(255,253,248,0.94)',
              color: wished ? '#B42318' : '#545A4B',
              boxShadow: '0 6px 18px rgba(34,48,31,0.18)',
              '&:hover': { bgcolor: '#FFFFFF', color: '#B42318' },
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={wished ? 'filled' : 'outline'}
                initial={{ scale: shouldReduceMotion ? 1 : 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: shouldReduceMotion ? 1 : 0.5, opacity: 0 }}
                transition={{ duration: 0.18 }}
                style={{ display: 'flex' }}
              >
                {wished ? <FavoriteIcon /> : <FavoriteBorderIcon />}
              </motion.span>
            </AnimatePresence>
          </IconButton>

          {/* معاينة سريعة: زر حبّة ظاهر دائمًا للمس ولوحة المفاتيح */}
          <Button
            onClick={() => setQuickOpen(true)}
            startIcon={<VisibilityOutlinedIcon sx={{ fontSize: 18 }} />}
            sx={{
              position: 'absolute',
              bottom: 12,
              insetInlineEnd: 22,
              minHeight: 40,
              paddingInline: '14px',
              fontSize: '13px',
              fontWeight: 800,
              bgcolor: 'rgba(34,48,31,0.82)',
              color: '#FAF6EE',
              backdropFilter: 'blur(6px)',
              '&:hover': { bgcolor: 'custom.brandDeep', color: '#FFFFFF' },
            }}
          >
            {t('quickView')}
          </Button>
        </Box>

        <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', pt: 2 }}>
          <Typography variant="h5" component="h3" sx={{ mb: 0.75 }}>
            <Box
              component={RouterLink}
              to={`/menu/${product.slug}`}
              sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
            >
              {highlight(name, searchQuery)}
            </Box>
          </Typography>
          <Typography
            variant="body2"
            color="textSecondary"
            sx={{
              mb: 2,
              flex: 1,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {desc}
          </Typography>

          <Box
            aria-hidden="true"
            sx={{ borderTop: '1.5px dashed', borderColor: 'custom.sand', mb: 2 }}
          />

          <Stack direction="row" spacing={1.5} sx={{ justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
            <Box>
              <Typography variant="caption" color="textSecondary" sx={{ display: 'block', lineHeight: 1.3 }}>
                {t('price')}
              </Typography>
              <Typography sx={{ fontSize: '21px', fontWeight: 800, color: 'primary.main', lineHeight: 1.25 }}>
                {formatPrice(product.price, lang)}
              </Typography>
            </Box>
            <Button
              variant="contained"
              color="secondary"
              startIcon={<AddShoppingCartIcon />}
              disabled={!product.available}
              onClick={handleAdd}
              sx={{
                minHeight: 48,
                paddingInline: '18px',
                ...(pulse && !shouldReduceMotion
                  ? {
                      animation: 'loqma-pulse 0.6s ease',
                      '@keyframes loqma-pulse': {
                        '0%,100%': { transform: 'scale(1)' },
                        '50%': { transform: 'scale(1.07)' },
                      },
                    }
                  : {}),
              }}
            >
              {t('addToCart')}
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <QuickViewModal product={product} open={quickOpen} onClose={() => setQuickOpen(false)} />
    </>
  );
}
