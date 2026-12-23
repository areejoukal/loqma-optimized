// src/components/home/TrustBar.jsx
// شريط قيم صادقة: تجربة تجريبية، أسعار واضحة، أطباق أصيلة، بحث وتصفية.
// الأيقونات مطابقة للنصوص الحالية (لا توصيل/دفع/دعم).
import { Box, Container, Stack, Typography } from '@mui/material';
import TouchAppOutlinedIcon from '@mui/icons-material/TouchAppOutlined';
import PriceCheckOutlinedIcon from '@mui/icons-material/PriceCheckOutlined';
import RestaurantOutlinedIcon from '@mui/icons-material/RestaurantOutlined';
import ManageSearchOutlinedIcon from '@mui/icons-material/ManageSearchOutlined';
import { useAppSettings } from '../../context/AppSettingsContext';
import Reveal from '../common/Reveal';

export default function TrustBar() {
  const { t } = useAppSettings();

  const items = [
    { icon: TouchAppOutlinedIcon, title: t('trustDelivery'), desc: t('trustDeliveryDesc') },
    { icon: PriceCheckOutlinedIcon, title: t('trustSecure'), desc: t('trustSecureDesc') },
    { icon: RestaurantOutlinedIcon, title: t('trustFresh'), desc: t('trustFreshDesc') },
    { icon: ManageSearchOutlinedIcon, title: t('trustSupport'), desc: t('trustSupportDesc') },
  ];

  return (
    <Container maxWidth="lg" sx={{ pt: { xs: 2, md: 3 }, pb: { xs: 1, md: 2 } }}>
      <Reveal>
        <Box
          sx={{
            borderRadius: { xs: '24px', md: '30px' },
            bgcolor: 'custom.sandSoft',
            border: '1px solid',
            borderColor: 'custom.border',
            px: { xs: 2.5, md: 4 },
            py: { xs: 3, md: 3.5 },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' },
            gap: { xs: 2.5, md: 3 },
          }}
        >
          {items.map((it) => (
            <Stack key={it.title} direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
              <Box
                sx={{
                  width: 52,
                  height: 58,
                  flexShrink: 0,
                  borderRadius: '999px 999px 14px 14px',
                  bgcolor: 'background.paper',
                  border: '1.5px solid',
                  borderColor: 'custom.sand',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <it.icon sx={{ fontSize: 26, color: 'custom.accentStrong' }} />
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="body2" sx={{ fontWeight: 800, fontSize: { xs: '13.5px', md: '14.5px' } }}>
                  {it.title}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  {it.desc}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Box>
      </Reveal>
    </Container>
  );
}
