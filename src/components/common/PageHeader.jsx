// src/components/common/PageHeader.jsx
// رأس صفحة موحّد: لوحة رملية/خضراء ناعمة بأقواس زخرفية وعنوان تحريري.
import { Box, Typography } from '@mui/material';
import { ArchPattern, Eyebrow } from './Ornament';

export default function PageHeader({ title, subtitle, eyebrow, align = 'start', children, sx }) {
  const centered = align === 'center';
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: { xs: '26px', md: '34px' },
        bgcolor: 'custom.brandSubtle',
        border: '1px solid',
        borderColor: 'custom.border',
        px: { xs: 3, sm: 4, md: 6 },
        py: { xs: 4, md: 5.5 },
        mb: { xs: 4, md: 5 },
        textAlign: align,
        ...sx,
      }}
    >
      <ArchPattern
        color="rgba(143,163,127,0.35)"
        sx={{
          width: 300,
          height: 380,
          top: -150,
          insetInlineEnd: -90,
          display: { xs: 'none', sm: 'block' },
        }}
      />
      <Box sx={{ position: 'relative', zIndex: 1, maxWidth: centered ? 640 : 720, mx: centered ? 'auto' : 0 }}>
        {eyebrow && <Eyebrow align={align} sx={{ mb: 1.5 }}>{eyebrow}</Eyebrow>}
        <Typography variant="h1" component="h1" sx={{ mb: subtitle ? 1.5 : 0 }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="subtitle1" component="p" color="textSecondary">
            {subtitle}
          </Typography>
        )}
        {children}
      </Box>
    </Box>
  );
}
