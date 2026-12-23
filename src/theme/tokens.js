// src/theme/tokens.js
// المصدر الوحيد لكل قيم التصميم — هوية «لُقمة» المطوّرة:
// أخضر غابي عميق + نحاسي/طيني + عاجي دافئ + رمل. ألوان مسطحة بلا تدرجات.

export const colors = {
  // الأخضر الغابي ودرجاته
  brandDeep: '#22301F',
  brandPrimary: '#35452F',
  brandHover: '#2B3A27',
  brandActive: '#1F2C1C',
  brandMoss: '#5C7050',
  brandSage: '#8FA37F',
  brandSoft: '#E7ECDD',
  brandSubtle: '#F1F3E9',
  // النحاسي / الطيني
  accent: '#B95F43',
  accentStrong: '#9E4D35', // للنصوص الصغيرة والأزرار (تباين AA على الأبيض)
  accentHover: '#8A4230',
  accentDeep: '#7E3B27',
  claySoft: '#F6E3D8',
  // الرمل والعاجي
  sand: '#E9DCC8',
  sandSoft: '#F4EDE0',
  sandDeep: '#D9C6A5',
  ivory: '#FAF6EE',
};

export const lightPalette = {
  background: '#FAF6EE',
  surface: '#FFFDF8',
  surfaceSecondary: '#F4EDE0',
  surfaceElevated: '#FFFFFF',
  textPrimary: '#23281F',
  textSecondary: '#545A4B',
  textMuted: '#6A7060',
  border: '#E3D9C6',
  divider: '#EBE2D0',
  disabled: '#B9BDB4',
  brandDeep: colors.brandDeep,
  brandPrimary: colors.brandPrimary,
  brandHover: colors.brandHover,
  brandActive: colors.brandActive,
  brandMoss: colors.brandMoss,
  brandSage: colors.brandSage,
  brandSoft: colors.brandSoft,
  brandSubtle: colors.brandSubtle,
  accent: colors.accent,
  accentStrong: colors.accentStrong,
  accentHover: colors.accentHover,
  accentSoft: colors.claySoft,
  sand: colors.sand,
  sandSoft: colors.sandSoft,
  sandDeep: colors.sandDeep,
  focus: colors.accentStrong,
  // شريط التنقل الزجاجي عند التمرير
  navGlass: 'rgba(250, 246, 238, 0.88)',
};

export const darkPalette = {
  background: '#141812',
  surface: '#1D221A',
  surfaceSecondary: '#262C21',
  surfaceElevated: '#2C3327',
  textPrimary: '#F3EFE3',
  textSecondary: '#C6C9B8',
  textMuted: '#A8AD9A',
  border: '#3A4132',
  divider: '#313829',
  disabled: '#4A5145',
  brandDeep: '#1A2418',
  brandPrimary: '#AEC29B',
  brandHover: '#C0D2AE',
  brandActive: '#97AC82',
  brandMoss: '#8FA37F',
  brandSage: '#8FA37F',
  brandSoft: '#2E3828',
  brandSubtle: '#232A1F',
  accent: '#E8A183',
  accentStrong: '#E8A183',
  accentHover: '#F0B49C',
  accentSoft: '#3A2A22',
  sand: '#3A3527',
  sandSoft: '#2A2C22',
  sandDeep: '#57503C',
  focus: '#E8A183',
  navGlass: 'rgba(20, 24, 18, 0.88)',
};

export const statusColors = {
  success: { text: '#2E6B45', bg: '#E4F0E4' },
  error: { text: '#B42318', bg: '#FDECEC' },
  warning: { text: '#8A5A00', bg: '#FFF3D6' },
  info: { text: '#315B7D', bg: '#EAF2F8' },
};

export const fonts = {
  arHeading: '"Alexandria", "IBM Plex Sans Arabic", sans-serif',
  arBody: '"IBM Plex Sans Arabic", "Alexandria", sans-serif',
  enBody: '"Inter", "IBM Plex Sans Arabic", sans-serif',
};

export const fontSizes = {
  display: '56px',
  h1: '44px',
  h2: '34px',
  h3: '25px',
  h4: '20px',
  h5: '17px',
  bodyLarge: '18px',
  body: '16px',
  bodySmall: '14px',
  caption: '12.5px',
  button: '15px',
  price: '21px',
};

export const fontWeights = {
  regular: 400,
  medium: 500,
  semiBold: 600,
  bold: 700,
  extraBold: 800,
};

// أنصاف أقطار أدفأ وأكبر — بطاقات مستديرة بسخاء، وأزرار حبّة (pill)
export const radii = {
  sm: '10px',
  md: '14px',
  lg: '20px',
  xl: '26px',
  xxl: '34px',
  full: '999px',
  // قوس عربي: قمة نصف دائرية وقاعدة مستديرة بخفة
  arch: '999px 999px 22px 22px',
  archSm: '999px 999px 14px 14px',
};

// ظلال ناعمة ملوّنة بخفة بلون الغابة/الطين بدل الرمادي البارد
export const shadows = {
  card: '0 2px 10px rgba(53, 69, 47, 0.07), 0 1px 3px rgba(53, 69, 47, 0.05)',
  cardHover: '0 18px 36px rgba(53, 69, 47, 0.14), 0 6px 14px rgba(185, 95, 67, 0.10)',
  menu: '0 16px 40px rgba(34, 48, 31, 0.18)',
  dialog: '0 28px 72px rgba(34, 48, 31, 0.28)',
  nav: '0 6px 24px rgba(53, 69, 47, 0.10)',
  cta: '0 10px 24px rgba(158, 77, 53, 0.32)',
};

export const componentHeights = {
  buttonLarge: 54,
  buttonMedium: 48,
  buttonSmall: 44, // هدف لمس لا يقل عن 44px
  input: 52,
  navbarDesktop: 76,
  navbarMobile: 64,
};

export const breakpoints = {
  xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536,
};
