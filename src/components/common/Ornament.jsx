// src/components/common/Ornament.jsx
// زخارف خفيفة مستوحاة من الزخرفة العربية: أقواس، نقاط، فواصل منحنية.
// SVG داخلي فقط — بلا صور أو ملفات جديدة.
import { Box, Stack, Typography } from '@mui/material';

/**
 * فاصل منحنى يوضع أسفل قسم ملوّن/صورة لينساب إلى لون القسم التالي.
 * color: لون القسم التالي (قيمة palette مثل 'background.default').
 */
export function CurveDivider({ color = 'background.default', flip = false, sx }) {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'absolute',
        insetInline: 0,
        bottom: -1,
        lineHeight: 0,
        color,
        transform: flip ? 'scaleX(-1)' : undefined,
        pointerEvents: 'none',
        zIndex: 3,
        ...sx,
      }}
    >
      <Box
        component="svg"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        sx={{ width: '100%', height: { xs: 36, sm: 48, md: 64 }, display: 'block' }}
      >
        <path
          d="M0,72 L0,44 C240,8 480,0 720,14 C960,28 1200,52 1440,30 L1440,72 Z"
          fill="currentColor"
        />
      </Box>
    </Box>
  );
}

/** صف نقاط ومعيّن صغير — توقيع زخرفي تحت العناوين. */
export function DotOrnament({ align = 'start', sx }) {
  const dot = (size, color, key) => (
    <Box
      key={key}
      sx={{ width: size, height: size, borderRadius: '50%', bgcolor: color, flexShrink: 0 }}
    />
  );
  return (
    <Stack
      aria-hidden="true"
      direction="row"
      spacing={0.75}
      sx={{
        alignItems: 'center',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        ...sx,
      }}
    >
      {dot(5, 'custom.sandDeep', 'a')}
      {dot(5, 'custom.brandSage', 'b')}
      <Box
        sx={{
          width: 9,
          height: 9,
          bgcolor: 'custom.accent',
          transform: 'rotate(45deg)',
          borderRadius: '2px',
          flexShrink: 0,
        }}
      />
      {dot(5, 'custom.brandSage', 'c')}
      {dot(5, 'custom.sandDeep', 'd')}
      <Box sx={{ height: 2, width: 44, borderRadius: 2, bgcolor: 'custom.sand', flexShrink: 0 }} />
    </Stack>
  );
}

/** تسمية صغيرة فوق العنوان (eyebrow) مع قوس مصغّر. */
export function Eyebrow({ children, align = 'start', color = 'custom.accentStrong', sx }) {
  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{
        alignItems: 'center',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        ...sx,
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          width: 18,
          height: 22,
          border: '2px solid',
          borderColor: color,
          borderRadius: '999px 999px 4px 4px',
          borderBottom: 'none',
          flexShrink: 0,
        }}
      />
      <Typography variant="overline" component="span" sx={{ color }}>
        {children}
      </Typography>
    </Stack>
  );
}

/**
 * إطارات أقواس متحدة المركز كخلفية زخرفية خفيفة داخل قسم.
 * تُرسم بحدود فقط وتُقصّ بحواف القسم (overflow hidden على الأب).
 */
export function ArchPattern({ color = 'rgba(250,246,238,0.16)', sx }) {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'absolute',
        pointerEvents: 'none',
        width: 420,
        height: 520,
        ...sx,
      }}
    >
      {[0, 44, 88].map((inset) => (
        <Box
          key={inset}
          sx={{
            position: 'absolute',
            inset,
            border: `1.5px solid ${color}`,
            borderRadius: '999px 999px 24px 24px',
          }}
        />
      ))}
      {/* نقاط زخرفية */}
      {[70, 110, 150].map((top, i) => (
        <Box
          key={top}
          sx={{
            position: 'absolute',
            top,
            insetInlineStart: 36 + i * 6,
            width: 6,
            height: 6,
            borderRadius: '50%',
            bgcolor: color,
          }}
        />
      ))}
    </Box>
  );
}
