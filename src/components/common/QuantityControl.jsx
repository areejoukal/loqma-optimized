// src/components/common/QuantityControl.jsx
import { IconButton, Stack, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useAppSettings } from '../../context/AppSettingsContext';

export default function QuantityControl({ value, onIncrement, onDecrement, min = 1, max = 99, size = 'medium' }) {
  const { t } = useAppSettings();
  const btn = size === 'small' ? 40 : 44;

  return (
    <Stack
      direction="row"
      sx={{
        alignItems: 'center',
        border: '1.5px solid',
        borderColor: 'custom.border',
        borderRadius: '999px',
        bgcolor: 'background.paper',
        width: 'fit-content',
        p: 0.5,
        gap: 0.25,
      }}
    >
      <IconButton
        onClick={onDecrement}
        disabled={value <= min}
        aria-label={t('decreaseQty')}
        sx={{
          minWidth: btn,
          minHeight: btn,
          bgcolor: 'custom.brandSoft',
          color: 'primary.main',
          '&:hover': { bgcolor: 'custom.brandSoft', color: 'primary.main' },
          '&.Mui-disabled': { bgcolor: 'transparent', color: 'text.disabled' },
        }}
      >
        <RemoveIcon fontSize="small" />
      </IconButton>
      <Typography
        aria-live="polite"
        sx={{ minWidth: 36, textAlign: 'center', fontWeight: 700, fontSize: '16px' }}
      >
        {value}
      </Typography>
      <IconButton
        onClick={onIncrement}
        disabled={value >= max}
        aria-label={t('increaseQty')}
        sx={{
          minWidth: btn,
          minHeight: btn,
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          '&:hover': { bgcolor: 'primary.dark', color: 'primary.contrastText' },
          '&.Mui-disabled': { bgcolor: 'custom.surfaceSecondary', color: 'text.disabled' },
        }}
      >
        <AddIcon fontSize="small" />
      </IconButton>
    </Stack>
  );
}
