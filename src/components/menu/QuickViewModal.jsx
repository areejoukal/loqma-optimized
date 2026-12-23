// src/components/menu/QuickViewModal.jsx
import { useNavigate } from 'react-router-dom';
import {
  Box, Button, Chip, Dialog, DialogContent, DialogActions, IconButton, Stack, Typography,
} from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import CloseIcon from '@mui/icons-material/Close';
import { useAppSettings } from '../../context/AppSettingsContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/formatPrice';
import { getDefaultSizeOption, getPriceWithOptions, productImageSrcSet } from '../../data/products';
import { DotOrnament } from '../common/Ornament';

export default function QuickViewModal({ product, open, onClose }) {
  const { t, lang } = useAppSettings();
  const { addItem } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  if (!product) return null;

  const defaultSize = getDefaultSizeOption(product);
  const price = getPriceWithOptions(product, defaultSize?.id);

  const handleAdd = () => {
    addItem(product.id, 1, { sizeOptionId: defaultSize?.id ?? null, extraOptionIds: [] });
    showToast(t('addedToCart'));
    onClose();
  };

  const handleDetails = () => {
    onClose();
    navigate(`/menu/${product.slug}`);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth aria-label={product.name[lang]}>
      <IconButton
        onClick={onClose}
        aria-label={t('close')}
        sx={{
          position: 'absolute',
          top: 14,
          insetInlineEnd: 14,
          zIndex: 2,
          bgcolor: 'rgba(255,253,248,0.94)',
          color: '#35452F',
          boxShadow: '0 6px 18px rgba(34,48,31,0.18)',
          '&:hover': { bgcolor: '#FFFFFF', color: '#9E4D35' },
        }}
      >
        <CloseIcon />
      </IconButton>

      <DialogContent sx={{ p: { xs: 2, sm: 2.5 }, pb: 0 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1.1fr' },
            gap: { xs: 2.5, sm: 3 },
            alignItems: 'stretch',
          }}
        >
          <Box
            sx={{
              borderRadius: '999px 999px 22px 22px',
              overflow: 'hidden',
              aspectRatio: { xs: '4 / 3', sm: 'auto' },
              minHeight: { sm: 300 },
              bgcolor: 'custom.sandSoft',
            }}
          >
            <Box
              component="img"
              src={product.image}
              srcSet={productImageSrcSet(product, [400, 800])}
              sizes="(max-width: 600px) 100vw, 300px"
              alt={product.alt[lang]}
              sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Box>

          <Stack spacing={1.5} sx={{ justifyContent: 'center', py: { sm: 1 } }}>
            <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
              {product.isPopular && (
                <Chip label={t('popular')} color="secondary" size="small" sx={{ fontWeight: 800 }} />
              )}
              <Chip
                label={product.available ? t('available') : t('outOfStock')}
                color={product.available ? 'success' : 'error'}
                variant="outlined"
                size="small"
                sx={{ fontWeight: 700 }}
              />
            </Stack>
            <Typography variant="h3" component="h2">{product.name[lang]}</Typography>
            <DotOrnament />
            <Typography variant="body2" color="textSecondary">
              {product.description[lang]}
            </Typography>
            <Box
              sx={{
                mt: 0.5,
                width: 'fit-content',
                bgcolor: 'custom.sandSoft',
                border: '1px solid',
                borderColor: 'custom.sand',
                borderRadius: '16px',
                px: 2.5,
                py: 1.25,
              }}
            >
              <Typography variant="caption" color="textSecondary" sx={{ display: 'block' }}>
                {t('price')}
              </Typography>
              <Typography sx={{ fontSize: '26px', fontWeight: 800, color: 'primary.main', lineHeight: 1.3 }}>
                {formatPrice(price, lang)}
              </Typography>
            </Box>
          </Stack>
        </Box>
      </DialogContent>

      <DialogActions sx={{ gap: 1.5, flexDirection: { xs: 'column-reverse', sm: 'row' } }}>
        <Button onClick={handleDetails} variant="outlined" fullWidth size="large">
          {t('viewDetails')}
        </Button>
        <Button
          onClick={handleAdd}
          variant="contained"
          color="secondary"
          startIcon={<AddShoppingCartIcon />}
          disabled={!product.available}
          fullWidth
          size="large"
        >
          {t('addToCart')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
