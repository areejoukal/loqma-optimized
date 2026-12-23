// src/theme/theme.js
import { createTheme } from '@mui/material/styles';
import {
  lightPalette, darkPalette, statusColors, fonts,
  fontWeights, radii, shadows, componentHeights, breakpoints,
} from './tokens';

export function createAppTheme(mode = 'light', lang = 'ar') {
  const isDark = mode === 'dark';
  const isRtl = lang === 'ar';
  const p = isDark ? darkPalette : lightPalette;
  const headingFamily = isRtl ? fonts.arHeading : fonts.enBody;
  const bodyFamily = isRtl ? fonts.arBody : fonts.enBody;
  // لون نص فوق اللون الأساسي/النحاسي في كل وضع
  const onPrimary = isDark ? '#1A2418' : '#FFFDF8';
  const onAccent = isDark ? '#2A1A12' : '#FFFFFF';

  const palette = {
    mode,
    primary: {
      main: p.brandPrimary,
      dark: p.brandHover,
      light: p.brandMoss,
      contrastText: onPrimary,
    },
    secondary: {
      main: isDark ? p.accent : p.accentStrong,
      dark: p.accentHover,
      light: p.accent,
      contrastText: onAccent,
    },
    background: {
      default: p.background,
      paper: p.surface,
    },
    text: {
      primary: p.textPrimary,
      secondary: p.textSecondary,
      disabled: p.textMuted,
    },
    divider: p.divider,
    success: { main: isDark ? '#8FC7A2' : statusColors.success.text, light: statusColors.success.bg, contrastText: isDark ? '#12241A' : '#FFFFFF' },
    error: { main: isDark ? '#F0A49B' : statusColors.error.text, light: statusColors.error.bg, contrastText: isDark ? '#2A1210' : '#FFFFFF' },
    warning: { main: isDark ? '#EBC27A' : statusColors.warning.text, light: statusColors.warning.bg },
    info: { main: isDark ? '#9CC3E0' : statusColors.info.text, light: statusColors.info.bg },
    custom: {
      surface: p.surface,
      surfaceSecondary: p.surfaceSecondary,
      surfaceElevated: p.surfaceElevated,
      border: p.border,
      brandDeep: p.brandDeep,
      brandSoft: p.brandSoft,
      brandSubtle: p.brandSubtle,
      brandMoss: p.brandMoss,
      brandSage: p.brandSage,
      accent: p.accent,
      accentStrong: p.accentStrong,
      accentSoft: p.accentSoft,
      sand: p.sand,
      sandSoft: p.sandSoft,
      sandDeep: p.sandDeep,
      focus: p.focus,
      navGlass: p.navGlass,
    },
  };

  const typography = {
    fontFamily: bodyFamily,
    h1: {
      fontFamily: headingFamily,
      fontSize: { xs: '30px', sm: '36px', md: '44px' },
      fontWeight: fontWeights.extraBold,
      lineHeight: 1.22,
      letterSpacing: isRtl ? 0 : '-0.02em',
    },
    h2: {
      fontFamily: headingFamily,
      fontSize: { xs: '24px', sm: '29px', md: '34px' },
      fontWeight: fontWeights.bold,
      lineHeight: 1.28,
      letterSpacing: isRtl ? 0 : '-0.01em',
    },
    h3: {
      fontFamily: headingFamily,
      fontSize: { xs: '20px', sm: '22px', md: '25px' },
      fontWeight: fontWeights.bold,
      lineHeight: 1.35,
    },
    h4: {
      fontFamily: headingFamily,
      fontSize: { xs: '17px', sm: '19px', md: '20px' },
      fontWeight: fontWeights.bold,
      lineHeight: 1.4,
    },
    h5: {
      fontFamily: headingFamily,
      fontSize: { xs: '16px', md: '17px' },
      fontWeight: fontWeights.bold,
      lineHeight: 1.45,
    },
    h6: {
      fontFamily: headingFamily,
      fontSize: '15px',
      fontWeight: fontWeights.bold,
      lineHeight: 1.45,
    },
    subtitle1: {
      fontFamily: bodyFamily,
      fontSize: { xs: '15px', md: '17px' },
      fontWeight: fontWeights.medium,
      lineHeight: isRtl ? 1.75 : 1.6,
    },
    body1: {
      fontFamily: bodyFamily,
      fontSize: { xs: '15px', md: '16px' },
      fontWeight: fontWeights.regular,
      lineHeight: isRtl ? 1.8 : 1.65,
    },
    body2: {
      fontFamily: bodyFamily,
      fontSize: { xs: '13.5px', md: '14px' },
      fontWeight: fontWeights.regular,
      lineHeight: isRtl ? 1.75 : 1.6,
    },
    caption: {
      fontFamily: bodyFamily,
      fontSize: '12.5px',
      fontWeight: fontWeights.medium,
      lineHeight: 1.55,
    },
    overline: {
      fontFamily: bodyFamily,
      fontSize: '12.5px',
      fontWeight: fontWeights.bold,
      lineHeight: 1.5,
      letterSpacing: isRtl ? '0.02em' : '0.14em',
      textTransform: isRtl ? 'none' : 'uppercase',
    },
    button: {
      fontFamily: bodyFamily,
      fontSize: { xs: '14.5px', md: '15px' },
      fontWeight: fontWeights.bold,
      lineHeight: 1.4,
      textTransform: 'none',
    },
  };

  return createTheme({
    direction: isRtl ? 'rtl' : 'ltr',
    palette,
    typography,
    shape: { borderRadius: parseInt(radii.md, 10) },
    breakpoints: { values: breakpoints },
    spacing: 4,
    shadows: [
      'none',
      shadows.card, shadows.card, shadows.card,
      shadows.cardHover, shadows.cardHover, shadows.cardHover,
      shadows.menu, shadows.menu, shadows.menu, shadows.menu, shadows.menu,
      shadows.dialog, shadows.dialog, shadows.dialog, shadows.dialog,
      shadows.dialog, shadows.dialog, shadows.dialog, shadows.dialog,
      shadows.dialog, shadows.dialog, shadows.dialog, shadows.dialog,
      shadows.dialog,
    ],
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: p.background,
            color: p.textPrimary,
            fontFamily: bodyFamily,
          },
          '*': { boxSizing: 'border-box' },
          img: { maxWidth: '100%', height: 'auto', display: 'block' },
          a: { color: 'inherit' },
          '*:focus-visible': {
            outline: `2.5px solid ${p.focus}`,
            outlineOffset: 3,
            borderRadius: 6,
          },
          '::selection': { backgroundColor: p.accentStrong, color: onAccent },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: radii.full,
            fontFamily: bodyFamily,
            fontWeight: fontWeights.bold,
            textTransform: 'none',
            paddingInline: '24px',
            minHeight: componentHeights.buttonMedium,
            transition: 'background-color 0.22s ease, color 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease, transform 0.15s ease',
            '&:active': { transform: 'scale(0.98)' },
            '&.Mui-disabled': { backgroundColor: p.surfaceSecondary, color: p.textMuted },
          },
          containedPrimary: {
            backgroundColor: p.brandPrimary,
            color: onPrimary,
            boxShadow: isDark ? 'none' : '0 8px 20px rgba(53, 69, 47, 0.22)',
            '&:hover': { backgroundColor: p.brandHover, boxShadow: isDark ? 'none' : '0 10px 24px rgba(53, 69, 47, 0.26)' },
            '&:active': { backgroundColor: p.brandActive },
          },
          containedSecondary: {
            backgroundColor: isDark ? p.accent : p.accentStrong,
            color: onAccent,
            boxShadow: isDark ? 'none' : shadows.cta,
            '&:hover': { backgroundColor: p.accentHover },
          },
          outlined: {
            borderColor: p.border,
            borderWidth: '1.5px',
            color: p.brandPrimary,
            backgroundColor: 'transparent',
            '&:hover': { borderColor: p.brandPrimary, borderWidth: '1.5px', backgroundColor: p.brandSoft },
          },
          outlinedSecondary: {
            borderColor: p.accentStrong,
            color: p.accentStrong,
            '&:hover': { borderColor: p.accentHover, backgroundColor: p.accentSoft },
          },
          text: {
            color: p.brandPrimary,
            paddingInline: '16px',
            '&:hover': { backgroundColor: p.brandSoft },
          },
          sizeLarge: { minHeight: componentHeights.buttonLarge, paddingInline: '32px', fontSize: '16px' },
          sizeSmall: { minHeight: componentHeights.buttonSmall, paddingInline: '18px' },
          startIcon: { marginInlineEnd: 8, marginInlineStart: -2 },
          endIcon: { marginInlineStart: 8, marginInlineEnd: -2 },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: radii.full,
            color: p.textSecondary,
            minWidth: 44,
            minHeight: 44,
            transition: 'background-color 0.2s ease, color 0.2s ease, transform 0.15s ease',
            '&:hover': { backgroundColor: p.brandSoft, color: p.brandPrimary },
            '&:active': { transform: 'scale(0.94)' },
          },
          sizeSmall: { minWidth: 44, minHeight: 44 },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: radii.xl,
            backgroundColor: p.surface,
            border: `1px solid ${p.border}`,
            boxShadow: shadows.card,
            overflow: 'hidden',
            transition: 'box-shadow 0.35s ease, transform 0.35s ease, border-color 0.35s ease',
          },
        },
      },
      MuiCardContent: {
        styleOverrides: {
          root: {
            padding: '20px',
            '&:last-child': { paddingBottom: '20px' },
          },
        },
      },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
      MuiTextField: { defaultProps: { variant: 'outlined', size: 'medium' } },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: radii.md,
            backgroundColor: p.surface,
            minHeight: componentHeights.input,
            transition: 'box-shadow 0.2s ease',
            '& .MuiOutlinedInput-notchedOutline': { borderColor: p.border, borderWidth: '1.5px' },
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: p.brandMoss },
            '&.Mui-focused': { boxShadow: `0 0 0 4px ${p.brandSoft}` },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: p.brandPrimary, borderWidth: '1.5px' },
            '&.Mui-error .MuiOutlinedInput-notchedOutline': { borderColor: statusColors.error.text },
            '&.MuiInputBase-sizeSmall': { minHeight: 48, borderRadius: radii.md },
          },
          input: { padding: '13px 16px', fontFamily: bodyFamily, fontSize: '15.5px' },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            fontFamily: bodyFamily,
            fontWeight: fontWeights.medium,
            '&.Mui-focused': { color: p.brandPrimary },
          },
        },
      },
      MuiFormHelperText: { styleOverrides: { root: { fontFamily: bodyFamily, marginInlineStart: 4 } } },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: radii.full,
            fontFamily: bodyFamily,
            fontSize: '13px',
            fontWeight: fontWeights.semiBold,
            height: 32,
            borderWidth: '1.5px',
          },
          filledPrimary: { backgroundColor: p.brandPrimary, color: onPrimary },
          filledSecondary: { backgroundColor: isDark ? p.accent : p.accentStrong, color: onAccent },
          outlined: { borderColor: p.border, color: p.textSecondary, backgroundColor: p.surface },
          clickable: {
            minHeight: 44,
            paddingInline: 6,
            '&:hover': { backgroundColor: p.brandSoft },
          },
          label: { paddingInline: 12 },
        },
      },
      MuiAppBar: {
        defaultProps: { elevation: 0 },
        styleOverrides: { root: { color: p.textPrimary, backgroundImage: 'none' } },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: p.surface,
            backgroundImage: 'none',
            boxShadow: shadows.dialog,
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: radii.xxl,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.border}`,
            boxShadow: shadows.dialog,
            margin: 16,
          },
        },
      },
      MuiDialogActions: { styleOverrides: { root: { padding: '16px 20px 20px' } } },
      MuiBackdrop: {
        styleOverrides: {
          root: { backgroundColor: 'rgba(24, 32, 22, 0.55)', backdropFilter: 'blur(3px)' },
        },
      },
      MuiSnackbar: {
        styleOverrides: {
          root: {
            bottom: 24,
            // فوق شريط الإضافة اللاصق وأزرار الدرج على الجوال
            '@media (max-width: 899.95px)': { bottom: 104, left: 16, right: 16 },
          },
          anchorOriginBottomCenter: {
            bottom: 24,
            '@media (max-width: 899.95px)': { bottom: 104 },
          },
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: {
            borderRadius: radii.lg,
            fontFamily: bodyFamily,
            fontWeight: fontWeights.semiBold,
            fontSize: '14.5px',
            alignItems: 'center',
            boxShadow: shadows.menu,
            padding: '10px 18px',
          },
          filledSuccess: { backgroundColor: isDark ? '#2E5B3E' : '#2E6B45', color: '#F2F7EE' },
          filledError: { backgroundColor: isDark ? '#8C352C' : '#B42318', color: '#FFF3F1' },
          filledWarning: { backgroundColor: '#8A5A00', color: '#FFF8E6' },
          filledInfo: { backgroundColor: '#315B7D', color: '#EEF5FA' },
          icon: { marginInlineEnd: 10, opacity: 1 },
          action: { paddingInlineStart: 8, marginInlineEnd: -6 },
        },
      },
      MuiAccordion: {
        styleOverrides: {
          root: {
            borderRadius: `${radii.lg} !important`,
            backgroundColor: p.surface,
            border: `1.5px solid ${p.border}`,
            boxShadow: 'none',
            overflow: 'hidden',
            transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
            '&::before': { display: 'none' },
            '&.Mui-expanded': {
              borderColor: p.accent,
              boxShadow: shadows.card,
              margin: 0,
            },
          },
        },
      },
      MuiAccordionSummary: {
        styleOverrides: {
          root: { minHeight: 60, paddingInline: 20, '&.Mui-expanded': { minHeight: 60 } },
          content: { margin: '14px 0', '&.Mui-expanded': { margin: '14px 0' } },
          expandIconWrapper: {
            width: 36,
            height: 36,
            borderRadius: radii.full,
            backgroundColor: p.brandSoft,
            color: p.brandPrimary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'transform 0.3s ease, background-color 0.3s ease',
            '&.Mui-expanded': { transform: 'rotate(180deg)', backgroundColor: p.accentSoft, color: p.accentStrong },
          },
        },
      },
      MuiAccordionDetails: { styleOverrides: { root: { padding: '0 20px 20px' } } },
      MuiBadge: {
        styleOverrides: {
          badge: {
            fontFamily: bodyFamily,
            fontWeight: fontWeights.bold,
            fontSize: '11px',
            minWidth: 20,
            height: 20,
            border: `2px solid ${p.background}`,
          },
        },
      },
      MuiRating: { styleOverrides: { iconFilled: { color: p.accent }, iconEmpty: { color: p.border } } },
      MuiSkeleton: {
        styleOverrides: {
          root: { backgroundColor: p.sandSoft, borderRadius: radii.md },
          rectangular: { borderRadius: radii.lg },
        },
      },
      MuiDivider: { styleOverrides: { root: { borderColor: p.divider } } },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: radii.md,
            minHeight: 52,
            transition: 'background-color 0.2s ease, color 0.2s ease',
          },
        },
      },
      MuiCheckbox: {
        styleOverrides: {
          root: { color: p.brandMoss, padding: 10, '&.Mui-checked': { color: p.brandPrimary } },
        },
      },
      MuiRadio: {
        styleOverrides: {
          root: { color: p.brandMoss, padding: 10, '&.Mui-checked': { color: p.brandPrimary } },
        },
      },
      MuiSelect: { styleOverrides: { root: { borderRadius: radii.md, fontFamily: bodyFamily } } },
      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: radii.lg,
            border: `1px solid ${p.border}`,
            boxShadow: shadows.menu,
            backgroundColor: p.surfaceElevated,
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            fontFamily: bodyFamily,
            fontSize: '12.5px',
            fontWeight: fontWeights.semiBold,
            backgroundColor: p.brandDeep,
            color: '#FAF6EE',
            borderRadius: radii.sm,
            padding: '6px 12px',
          },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: { height: 8, borderRadius: radii.full, backgroundColor: p.sandSoft },
          bar: { borderRadius: radii.full, backgroundColor: p.accent },
        },
      },
    },
  });
}
