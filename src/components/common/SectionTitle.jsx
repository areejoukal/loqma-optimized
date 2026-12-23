// src/components/common/SectionTitle.jsx
import { Box, Typography } from '@mui/material';
import { DotOrnament, Eyebrow } from './Ornament';

export default function SectionTitle({ title, subtitle, eyebrow, align = 'start', sx }) {
  const centered = align === 'center';
  return (
    <Box sx={{ textAlign: align, mb: { xs: 4, md: 5 }, ...sx }}>
      {eyebrow && <Eyebrow align={align} sx={{ mb: 1.5 }}>{eyebrow}</Eyebrow>}
      <Typography variant="h2" component="h2" sx={{ mb: 1.5 }}>
        {title}
      </Typography>
      <DotOrnament align={align} sx={{ mb: subtitle ? 2 : 0 }} />
      {subtitle && (
        <Typography
          variant="subtitle1" component="p"
          color="textSecondary"
          sx={{ maxWidth: 640, mx: centered ? 'auto' : 0 }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}
