// src/pages/CartPage.jsx
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  Box, Button, Card, CardContent, Chip, Container, IconButton, Stack, Typography,
} from '@mui/material';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { useAppSettings } from '../context/AppSettingsContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import { productImageUrl } from '../data/products';
import QuantityControl from '../components/common/QuantityControl';
import EmptyState from '../components/common/EmptyState';
import Reveal from '../components/common/Reveal';
import PageHeader from '../components/common/PageHeader';
import OrderSteps from '../components/common/OrderSteps';
import SEO from '../components/seo/SEO';

export default function CartPage() {
  const { t, lang } = useAppSettings();
  const { items, totalPrice, totalQuantity, increment, decrement, removeItem, clearCart } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <SEO title={t('metaCartTitle')} description={t('metaCartDescription')} path="/cart" noindex />
        <EmptyState
          title={t('cartEmpty')}
          text={t('cartEmptyText')}
          actionLabel={t('exploreMenu')}
          onAction={() => navigate('/menu')}
          icon={ShoppingBagOutlinedIcon}
        />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3.5, md: 5 }, pb: { xs: 7, md: 10 } }}>
      <SEO title={t('metaCartTitle')} description={t('metaCartDescription')} path="/cart" noindex />

      <Reveal>
        <PageHeader
          eyebrow={t('brandName')}
          title={t('cartTitle')}
          subtitle={t('itemsCount', totalQuantity)}
          sx={{ mb: { xs: 3.5, md: 4.5 } }}
        />
      </Reveal>

      <OrderSteps current={1} sx={{ mb: { xs: 4.5, md: 6 } }} />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 2fr) minmax(0, 1fr)' },
          gap: { xs: 3, md: 4 },
          alignItems: 'start',
        }}
      >
        <Stack spacing={2}>
          {items.map(({ key, product, sizeOption, extraOptions, quantity, unitPrice, lineTotal }, i) => (
            <Reveal key={key} delay={0.04 * i}>
              <Card
                sx={{
                  '&:hover': { boxShadow: '0 14px 30px rgba(53,69,47,0.12)', borderColor: 'custom.sandDeep' },
                }}
              >
                <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
                  <Stack direction="row" spacing={{ xs: 2, sm: 2.5 }} sx={{ alignItems: 'center' }}>
                    <Box
                      component="img"
                      src={productImageUrl(product, 400)}
                      alt={product.alt[lang]}
                      sx={{
                        width: { xs: 76, sm: 96 },
                        height: { xs: 88, sm: 108 },
                        objectFit: 'cover',
                        borderRadius: '999px 999px 16px 16px',
                        flexShrink: 0,
                      }}
                    />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography variant="h5" component="h3" sx={{ mb: 0.5 }}>
                        {product.name[lang]}
                      </Typography>
                      {(sizeOption || extraOptions.length > 0) && (
                        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.75, mb: 1 }}>
                          {[sizeOption, ...extraOptions].filter(Boolean).map((o) => (
                            <Chip
                              key={o.id}
                              label={o.name[lang]}
                              size="small"
                              variant="outlined"
                              sx={{ height: 27, fontSize: '12px' }}
                            />
                          ))}
                        </Stack>
                      )}
                      <Typography variant="body2" color="textSecondary">
                        {formatPrice(unitPrice, lang)}
                      </Typography>
                      <Stack
                        direction="row"
                        sx={{
                          mt: 1.5,
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                          gap: 1.5,
                        }}
                      >
                        <QuantityControl
                          value={quantity}
                          onIncrement={() => increment(key)}
                          onDecrement={() => decrement(key)}
                          size="small"
                        />
                        <Typography sx={{ fontSize: '18px', fontWeight: 800, color: 'primary.main' }}>
                          {formatPrice(lineTotal, lang)}
                        </Typography>
                      </Stack>
                    </Box>
                    <IconButton
                      onClick={() => removeItem(key)}
                      aria-label={t('removeItem')}
                      sx={{
                        alignSelf: 'flex-start',
                        color: 'error.main',
                        '&:hover': { backgroundColor: 'error.light', color: 'error.main' },
                      }}
                    >
                      <DeleteOutlinedIcon />
                    </IconButton>
                  </Stack>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </Stack>

        <Reveal delay={0.15}>
          <Card
            sx={{
              position: { md: 'sticky' },
              top: { md: 104 },
              bgcolor: 'custom.brandSubtle',
              borderColor: 'custom.sand',
            }}
          >
            <CardContent sx={{ p: { xs: 3, md: 3.5 } }}>
              <Typography variant="h4" component="h2" sx={{ mb: 2.5 }}>{t('orderSummary')}</Typography>
              <Stack spacing={1.75} sx={{ mb: 3 }}>
                <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="textSecondary">{t('quantity')}</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {t('itemsCount', totalQuantity)}
                  </Typography>
                </Stack>
                <Box aria-hidden="true" sx={{ borderTop: '1.5px dashed', borderColor: 'custom.sandDeep' }} />
                <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <Typography variant="h5">{t('total')}</Typography>
                  <Typography sx={{ fontSize: '26px', fontWeight: 800, color: 'primary.main' }}>
                    {formatPrice(totalPrice, lang)}
                  </Typography>
                </Stack>
              </Stack>
              <Stack spacing={1.5}>
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  fullWidth
                  onClick={() => navigate('/checkout')}
                >
                  {t('proceedToCheckout')}
                </Button>
                <Button
                  component={RouterLink}
                  to="/menu"
                  variant="outlined"
                  fullWidth
                  sx={{ bgcolor: 'background.paper' }}
                >
                  {t('continueShopping')}
                </Button>
                <Button variant="text" onClick={clearCart} sx={{ color: 'error.main' }}>
                  {t('clearCart')}
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Reveal>
      </Box>
    </Container>
  );
}
