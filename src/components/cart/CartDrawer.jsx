// src/components/cart/CartDrawer.jsx
import { useNavigate } from 'react-router-dom';
import {
  Box, Button, Chip, Drawer, IconButton, Stack, Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';

import { useAppSettings } from '../../context/AppSettingsContext';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import { productImageUrl } from '../../data/products';
import QuantityControl from '../common/QuantityControl';
import { ArchPattern } from '../common/Ornament';

export default function CartDrawer({ open, onClose }) {
  const { t, lang } = useAppSettings();
  const { items, totalPrice, totalQuantity, increment, decrement, removeItem, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  const handleViewCart = () => {
    onClose();
    navigate('/cart');
  };

  return (
    <Drawer
      anchor={lang === 'ar' ? 'left' : 'right'}
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            width: 'min(100vw, 420px)',
            display: 'flex',
            flexDirection: 'column',
            borderStartStartRadius: { xs: 0, sm: 28 },
            borderEndStartRadius: { xs: 0, sm: 28 },
            overflow: 'hidden',
          },
        },
      }}
    >
      {/* رأس الدرج */}
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          bgcolor: 'custom.brandDeep',
          color: '#FAF6EE',
          px: 3,
          py: 2.5,
        }}
      >
        <ArchPattern
          color="rgba(250,246,238,0.12)"
          sx={{ width: 220, height: 280, top: -150, insetInlineEnd: -70 }}
        />
        <Stack
          direction="row"
          sx={{ alignItems: 'center', justifyContent: 'space-between', position: 'relative', zIndex: 1 }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Box
              sx={{
                width: 46,
                height: 50,
                borderRadius: '999px 999px 13px 13px',
                bgcolor: 'rgba(250,246,238,0.12)',
                border: '1px solid rgba(250,246,238,0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShoppingBagOutlinedIcon />
            </Box>
            <Box>
              <Typography variant="h4" component="h2" sx={{ color: '#FAF6EE', lineHeight: 1.3 }}>
                {t('cartTitle')}
              </Typography>
              {totalQuantity > 0 && (
                <Typography variant="caption" sx={{ color: 'rgba(250,246,238,0.8)' }}>
                  {t('itemsCount', totalQuantity)}
                </Typography>
              )}
            </Box>
          </Stack>
          <IconButton
            onClick={onClose}
            aria-label={t('close')}
            sx={{
              color: '#FAF6EE',
              '&:hover': { backgroundColor: 'rgba(250,246,238,0.15)', color: '#FFFFFF' },
            }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>
      </Box>

      {/* المحتوى */}
      <Box sx={{ flex: 1, overflowY: 'auto', p: { xs: 2, sm: 2.5 }, bgcolor: 'background.default' }}>
        {items.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 7, px: 2 }}>
            <Box
              sx={{
                width: 116,
                height: 132,
                mx: 'auto',
                mb: 2.5,
                borderRadius: '999px 999px 24px 24px',
                bgcolor: 'custom.sandSoft',
                border: '1.5px dashed',
                borderColor: 'custom.sandDeep',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShoppingBagOutlinedIcon sx={{ fontSize: 50, color: 'custom.brandMoss' }} />
            </Box>
            <Typography variant="h5" component="h3" sx={{ mb: 1 }}>{t('cartEmpty')}</Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
              {t('cartEmptyText')}
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => { onClose(); navigate('/menu'); }}
            >
              {t('exploreMenu')}
            </Button>
          </Box>
        ) : (
          <Stack spacing={2}>
            {items.map(({ key, product, sizeOption, extraOptions, quantity, unitPrice, lineTotal }) => (
              <Box
                key={key}
                sx={{
                  display: 'flex',
                  gap: 2,
                  p: 1.75,
                  borderRadius: '22px',
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'custom.border',
                  boxShadow: '0 2px 10px rgba(53,69,47,0.06)',
                }}
              >
                <Box
                  component="img"
                  src={productImageUrl(product, 400)}
                  alt={product.alt[lang]}
                  sx={{
                    width: 76,
                    height: 86,
                    objectFit: 'cover',
                    borderRadius: '999px 999px 14px 14px',
                    flexShrink: 0,
                  }}
                />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
                    <Typography variant="body1" sx={{ fontWeight: 800, lineHeight: 1.45 }}>
                      {product.name[lang]}
                    </Typography>
                    <IconButton
                      onClick={() => removeItem(key)}
                      aria-label={t('removeItem')}
                      sx={{
                        minWidth: 40,
                        minHeight: 40,
                        mt: -0.75,
                        me: -0.75,
                        color: 'error.main',
                        '&:hover': { backgroundColor: 'error.light', color: 'error.main' },
                      }}
                    >
                      <DeleteOutlinedIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                  {(sizeOption || extraOptions.length > 0) && (
                    <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.75, my: 0.75 }}>
                      {[sizeOption, ...extraOptions].filter(Boolean).map((o) => (
                        <Chip
                          key={o.id}
                          label={o.name[lang]}
                          size="small"
                          variant="outlined"
                          sx={{ height: 26, fontSize: '12px' }}
                        />
                      ))}
                    </Stack>
                  )}
                  <Typography variant="caption" color="textSecondary">
                    {formatPrice(unitPrice, lang)}
                  </Typography>
                  <Stack
                    direction="row"
                    sx={{ mt: 1.25, alignItems: 'center', justifyContent: 'space-between', gap: 1 }}
                  >
                    <QuantityControl
                      value={quantity}
                      onIncrement={() => increment(key)}
                      onDecrement={() => decrement(key)}
                      size="small"
                    />
                    <Typography sx={{ fontWeight: 800, color: 'primary.main', fontSize: '16.5px' }}>
                      {formatPrice(lineTotal, lang)}
                    </Typography>
                  </Stack>
                </Box>
              </Box>
            ))}
            <Button
              variant="text"
              color="error"
              size="small"
              onClick={clearCart}
              sx={{ alignSelf: 'flex-start', color: 'error.main' }}
            >
              {t('clearCart')}
            </Button>
          </Stack>
        )}
      </Box>

      {/* ذيل الدرج */}
      {items.length > 0 && (
        <Box
          sx={{
            p: { xs: 2.5, sm: 3 },
            borderTop: '1px solid',
            borderColor: 'custom.border',
            bgcolor: 'custom.sandSoft',
            boxShadow: '0 -10px 30px rgba(53,69,47,0.10)',
          }}
        >
          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'baseline', mb: 2 }}>
            <Typography variant="h5">{t('total')}</Typography>
            <Typography sx={{ fontSize: '24px', fontWeight: 800, color: 'primary.main' }}>
              {formatPrice(totalPrice, lang)}
            </Typography>
          </Stack>
          <Stack spacing={1.25}>
            <Button variant="contained" color="secondary" size="large" fullWidth onClick={handleCheckout}>
              {t('proceedToCheckout')}
            </Button>
            <Button variant="outlined" fullWidth onClick={handleViewCart} sx={{ bgcolor: 'background.paper' }}>
              {t('navCart')}
            </Button>
          </Stack>
        </Box>
      )}
    </Drawer>
  );
}
