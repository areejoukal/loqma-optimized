// src/components/common/EmptyState.jsx
import { Box, Button, Typography } from '@mui/material';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import { DotOrnament } from './Ornament';

export default function EmptyState({ title, text, actionLabel, onAction, icon: Icon = RestaurantMenuIcon }) {
  return (
    <Box
      sx={{
        textAlign: 'center',
        py: { xs: 6, md: 9 },
        px: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 1.5,
      }}
    >
      {/* أيقونة داخل قوس رملي بإطار منقّط */}
      <Box
        sx={{
          position: 'relative',
          width: 132,
          height: 152,
          borderRadius: '999px 999px 26px 26px',
          bgcolor: 'custom.sandSoft',
          border: '1.5px solid',
          borderColor: 'custom.sand',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 1.5,
          '&::after': {
            content: '""',
            position: 'absolute',
            inset: 9,
            borderRadius: '999px 999px 20px 20px',
            border: '1.5px dashed',
            borderColor: 'custom.sandDeep',
            opacity: 0.65,
          },
        }}
      >
        <Icon sx={{ fontSize: 56, color: 'custom.brandMoss' }} />
      </Box>
      <Typography variant="h3" component="h2">{title}</Typography>
      <DotOrnament align="center" />
      {text && (
        <Typography variant="body1" color="textSecondary" sx={{ maxWidth: 460 }}>
          {text}
        </Typography>
      )}
      {actionLabel && onAction && (
        <Button variant="contained" size="large" onClick={onAction} sx={{ mt: 2 }}>
          {actionLabel}
        </Button>
      )}
    </Box>
  );
}
