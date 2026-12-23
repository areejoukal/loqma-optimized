// src/components/menu/ProductFilters.jsx
import { Box, Chip, Stack, TextField, InputAdornment, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';

import { useAppSettings } from '../../context/AppSettingsContext';
import { categories } from '../../data/categories';

export default function ProductFilters({ search, onSearch, category, onCategory }) {
  const { t } = useAppSettings();

  const allChips = [
    { id: 'all', label: t('allCategories') },
    ...categories.map((c) => ({ id: c.id, label: t(c.nameKey) })),
  ];

  return (
    <Stack spacing={2}>
      <TextField
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        placeholder={t('searchPlaceholder')}
        fullWidth
        slotProps={{
          htmlInput: { 'aria-label': t('searchAriaLabel') },
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'custom.brandMoss' }} />
              </InputAdornment>
            ),
            endAdornment: search ? (
              <InputAdornment position="end">
                <IconButton onClick={() => onSearch('')} aria-label={t('clearSearch')} edge="end">
                  <ClearIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ) : null,
          },
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: '999px',
            paddingInlineStart: 1,
            backgroundColor: 'background.paper',
          },
          '& input': { paddingInline: '6px' },
        }}
      />

      <Box
        className="no-scrollbar"
        sx={{
          display: 'flex',
          gap: 1.25,
          overflowX: 'auto',
          pb: 0.5,
          mx: { xs: -0.5, sm: 0 },
          px: { xs: 0.5, sm: 0 },
        }}
      >
        {allChips.map((chip) => {
          const selected = category === chip.id;
          return (
            <Chip
              key={chip.id}
              label={chip.label}
              onClick={() => onCategory(chip.id)}
              variant={selected ? 'filled' : 'outlined'}
              color={selected ? 'primary' : 'default'}
              aria-pressed={selected}
              sx={{
                flexShrink: 0,
                minHeight: 46,
                fontSize: '14.5px',
                fontWeight: selected ? 800 : 600,
                paddingInline: 1,
                boxShadow: selected ? '0 8px 20px rgba(53,69,47,0.25)' : 'none',
                transition: 'all 0.25s ease',
                '&:hover': {
                  backgroundColor: selected ? 'primary.dark' : 'custom.brandSoft',
                  color: selected ? 'primary.contrastText' : 'primary.main',
                },
              }}
            />
          );
        })}
      </Box>
    </Stack>
  );
}
