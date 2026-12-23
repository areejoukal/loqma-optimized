// src/pages/CheckoutPage.jsx
import { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box, Button, Card, CardContent, Container, IconButton, InputAdornment,
  LinearProgress, Stack, TextField, Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { useAppSettings } from '../context/AppSettingsContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../utils/formatPrice';
import EmptyState from '../components/common/EmptyState';
import SEO from '../components/seo/SEO';
import Reveal from '../components/common/Reveal';
import PageHeader from '../components/common/PageHeader';
import OrderSteps from '../components/common/OrderSteps';

import {
  computeCheckoutTotals, isValidPromo,
  FREE_DELIVERY_THRESHOLD, PROMO_CODE, PROMO_PERCENT,
} from '../utils/checkout';

export default function CheckoutPage() {
  const { t, lang } = useAppSettings();
  const { items, totalPrice, totalQuantity, clearCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState({});
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);

  if (items.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <SEO title={t('metaCheckoutTitle')} description={t('metaCheckoutDescription')} path="/checkout" noindex />
        <EmptyState
          title={t('cartEmpty')}
          text={t('cartEmptyCheckout')}
          actionLabel={t('exploreMenu')}
          onAction={() => navigate('/menu')}
          icon={ShoppingBagOutlinedIcon}
        />
      </Container>
    );
  }

  const { delivery, discount, total: grandTotal } = computeCheckoutTotals(
    totalPrice,
    { promoApplied: Boolean(appliedPromo) },
  );

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = t('fullNameRequired');
    if (!phone.trim()) e.phone = t('phoneRequired');
    else if (!/^[\d+\-\s()]{6,}$/.test(phone)) e.phone = t('phoneInvalid');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (isValidPromo(code)) {
      setAppliedPromo(PROMO_CODE);
      showToast(t('promoApplied'));
      setPromoInput('');
    } else {
      showToast(t('promoInvalid'), 'error');
    }
  };

  const handleRemovePromo = () => setAppliedPromo(null);

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    const ref = `LQ-${Math.floor(1000 + Math.random() * 9000)}`;
    const order = {
      ref, name, phone, items,
      subtotal: totalPrice, delivery, discount, total: grandTotal,
      quantity: totalQuantity, promo: appliedPromo,
    };
    sessionStorage.setItem('loqma:lastOrder', JSON.stringify(order));
    navigate('/order-confirmation', { state: { order } });
    clearCart();
  };

  const freeDeliveryProgress = Math.min(100, (totalPrice / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3.5, md: 5 }, pb: { xs: 7, md: 10 } }}>
      <SEO title={t('metaCheckoutTitle')} description={t('metaCheckoutDescription')} path="/checkout" noindex />

      <Reveal>
        <PageHeader
          eyebrow={t('brandName')}
          title={t('checkoutTitle')}
          subtitle={t('itemsCount', totalQuantity)}
          sx={{ mb: { xs: 3.5, md: 4.5 } }}
        />
      </Reveal>

      <OrderSteps current={2} sx={{ mb: { xs: 4.5, md: 6 } }} />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1.05fr) minmax(0, 1fr)' },
          gap: { xs: 3, md: 4 },
          alignItems: 'start',
        }}
      >
        <Reveal>
          <Stack spacing={3}>
            <Card>
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Typography variant="h4" component="h2" sx={{ mb: 3 }}>{t('customerInfo')}</Typography>
                <Box component="form" onSubmit={handleSubmit} noValidate>
                  <Stack spacing={2.5}>
                    <TextField
                      label={t('fullName')}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      error={!!errors.name}
                      helperText={errors.name}
                      fullWidth
                      autoComplete="name"
                      slotProps={{
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <PersonOutlinedIcon sx={{ color: 'custom.brandMoss' }} />
                            </InputAdornment>
                          ),
                        },
                      }}
                    />
                    <TextField
                      label={t('phoneNumber')}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      error={!!errors.phone}
                      helperText={errors.phone}
                      fullWidth
                      autoComplete="tel"
                      slotProps={{
                        htmlInput: { inputMode: 'tel' },
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <PhoneOutlinedIcon sx={{ color: 'custom.brandMoss' }} />
                            </InputAdornment>
                          ),
                        },
                      }}
                    />
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 0.5 }}>
                      <Button type="submit" variant="contained" color="secondary" size="large" fullWidth>
                        {t('confirmOrder')}
                      </Button>
                      <Button component={RouterLink} to="/cart" variant="outlined" size="large" fullWidth>
                        {t('backToCartBtn')}
                      </Button>
                    </Stack>
                  </Stack>
                </Box>
              </CardContent>
            </Card>

            {/* تنبيه النسخة التجريبية */}
            <Box
              sx={{
                display: 'flex',
                gap: 1.75,
                alignItems: 'flex-start',
                border: '1.5px dashed',
                borderColor: 'custom.accent',
                borderRadius: '22px',
                bgcolor: 'custom.accentSoft',
                px: 3,
                py: 2.5,
              }}
            >
              <InfoOutlinedIcon sx={{ color: 'custom.accentStrong', fontSize: 24, flexShrink: 0, mt: 0.25 }} />
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 800, mb: 0.25 }}>
                  {t('demoNoticeTitle')}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {t('demoNoticeText')}
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Reveal>

        <Reveal delay={0.12}>
          <Card
            sx={{
              position: { md: 'sticky' },
              top: { md: 104 },
              bgcolor: 'custom.brandSubtle',
              borderColor: 'custom.sand',
            }}
          >
            <CardContent sx={{ p: { xs: 3, md: 3.5 } }}>
              <Typography variant="h4" component="h2" sx={{ mb: 2.5 }}>
                {t('orderSummaryCheckout')}
              </Typography>

              <Stack spacing={1.75} sx={{ mb: 3 }}>
                {items.map(({ key, product, sizeOption, extraOptions, quantity, lineTotal }) => (
                  <Stack key={key} direction="row" spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <Typography variant="body2" color="textSecondary">
                      <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        {product.name[lang]}
                      </Box>
                      {(() => {
                        const labels = [sizeOption, ...extraOptions]
                          .filter(Boolean).map((o) => o.name[lang]);
                        return labels.length ? ` (${labels.join('، ')})` : '';
                      })()}
                      {` × ${quantity}`}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                      {formatPrice(lineTotal, lang)}
                    </Typography>
                  </Stack>
                ))}
              </Stack>

              <Box aria-hidden="true" sx={{ borderTop: '1.5px dashed', borderColor: 'custom.sandDeep', mb: 3 }} />

              {/* كود الخصم */}
              <Box sx={{ mb: 3 }}>
                {!appliedPromo ? (
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                    <TextField
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder={t('promoPlaceholder')}
                      fullWidth
                      slotProps={{
                        htmlInput: { 'aria-label': t('promoPlaceholder') },
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <LocalOfferOutlinedIcon sx={{ color: 'custom.accentStrong' }} />
                            </InputAdornment>
                          ),
                        },
                      }}
                      sx={{ '& .MuiOutlinedInput-root': { backgroundColor: 'background.paper' } }}
                    />
                    <Button
                      variant="outlined"
                      onClick={handleApplyPromo}
                      disabled={!promoInput.trim()}
                      sx={{ flexShrink: 0, bgcolor: 'background.paper', minWidth: { sm: 110 } }}
                    >
                      {t('promoApply')}
                    </Button>
                  </Stack>
                ) : (
                  <Stack
                    direction="row"
                    spacing={1.25}
                    sx={{
                      alignItems: 'center',
                      bgcolor: 'custom.brandSoft',
                      border: '1.5px dashed',
                      borderColor: 'primary.main',
                      px: 2,
                      py: 1.25,
                      borderRadius: '18px',
                    }}
                  >
                    <LocalOfferOutlinedIcon color="primary" />
                    <Typography variant="body2" sx={{ flex: 1, fontWeight: 800 }}>
                      {t('promoAppliedLabel', appliedPromo, PROMO_PERCENT)}
                    </Typography>
                    <IconButton onClick={handleRemovePromo} aria-label={t('promoRemove')}>
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                )}
              </Box>

              <Box aria-hidden="true" sx={{ borderTop: '1.5px dashed', borderColor: 'custom.sandDeep', mb: 3 }} />

              <Stack spacing={1.75}>
                <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="textSecondary">{t('subtotal')}</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatPrice(totalPrice, lang)}</Typography>
                </Stack>
                <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="textSecondary">{t('deliveryFee')}</Typography>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 700, color: delivery === 0 ? 'success.main' : 'text.primary' }}
                  >
                    {delivery === 0 ? t('deliveryFree') : formatPrice(delivery, lang)}
                  </Typography>
                </Stack>
                {discount > 0 && (
                  <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                    <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 700 }}>{t('discount')}</Typography>
                    <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 700 }}>
                      −{formatPrice(discount, lang)}
                    </Typography>
                  </Stack>
                )}
                <Box aria-hidden="true" sx={{ borderTop: '1.5px dashed', borderColor: 'custom.sandDeep' }} />
                <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <Typography variant="h5">{t('total')}</Typography>
                  <Typography sx={{ fontSize: '27px', fontWeight: 800, color: 'primary.main' }}>
                    {formatPrice(grandTotal, lang)}
                  </Typography>
                </Stack>
                {totalPrice < FREE_DELIVERY_THRESHOLD && (
                  <Box sx={{ pt: 0.5 }}>
                    <LinearProgress
                      variant="determinate"
                      value={freeDeliveryProgress}
                      aria-label={t('freeDeliveryHint', formatPrice(FREE_DELIVERY_THRESHOLD - totalPrice, lang))}
                      sx={{ mb: 1.25 }}
                    />
                    <Typography variant="caption" color="textSecondary" sx={{ display: 'block', textAlign: 'center', fontWeight: 600 }}>
                      {t('freeDeliveryHint', formatPrice(FREE_DELIVERY_THRESHOLD - totalPrice, lang))}
                    </Typography>
                  </Box>
                )}
              </Stack>
            </CardContent>
          </Card>
        </Reveal>
      </Box>
    </Container>
  );
}
