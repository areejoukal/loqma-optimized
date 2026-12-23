// src/components/common/OrderSteps.jsx
// مؤشر تقدم بصري لرحلة الطلب: السلة ← مراجعة الطلب ← التأكيد.
// عرضي فقط، يستخدم مفاتيح ترجمة موجودة.
import { Box, Stack, Typography } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import { useAppSettings } from '../../context/AppSettingsContext';

export default function OrderSteps({ current = 1, sx }) {
  const { t } = useAppSettings();
  const steps = [t('navCart'), t('checkoutTitle'), t('confirmationTitle')];

  return (
    <Stack
      direction="row"
      aria-label={steps[current - 1]}
      sx={{ alignItems: 'flex-start', maxWidth: 560, mx: 'auto', width: '100%', ...sx }}
    >
      {steps.map((label, i) => {
        const step = i + 1;
        const done = step < current;
        const active = step === current;
        return (
          <Stack key={label} direction="row" sx={{ flex: i < steps.length - 1 ? 1 : 'none', alignItems: 'flex-start' }}>
            <Stack spacing={1} sx={{ alignItems: 'center', minWidth: 64 }}>
              <Box
                aria-current={active ? 'step' : undefined}
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: '999px 999px 14px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '16px',
                  border: '2px solid',
                  borderColor: done || active ? 'primary.main' : 'custom.border',
                  bgcolor: done ? 'primary.main' : active ? 'custom.brandSoft' : 'background.paper',
                  color: done ? 'primary.contrastText' : active ? 'primary.main' : 'text.disabled',
                  boxShadow: active ? '0 8px 20px rgba(53,69,47,0.18)' : 'none',
                  transition: 'all 0.3s ease',
                }}
              >
                {done ? <CheckIcon fontSize="small" /> : step}
              </Box>
              <Typography
                variant="caption"
                sx={{
                  fontWeight: active ? 800 : 600,
                  color: active ? 'primary.main' : 'text.secondary',
                  textAlign: 'center',
                  maxWidth: 96,
                  lineHeight: 1.4,
                  fontSize: { xs: '11.5px', sm: '12.5px' },
                }}
              >
                {label}
              </Typography>
            </Stack>
            {i < steps.length - 1 && (
              <Box
                aria-hidden="true"
                sx={{
                  flex: 1,
                  height: 3,
                  borderRadius: 3,
                  mt: '21px',
                  mx: 1,
                  bgcolor: done ? 'primary.main' : 'custom.sand',
                  transition: 'background-color 0.3s ease',
                }}
              />
            )}
          </Stack>
        );
      })}
    </Stack>
  );
}
