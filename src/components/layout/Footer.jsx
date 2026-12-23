// src/components/layout/Footer.jsx
import {
  Box, Button, Container, Divider, IconButton, Link, Stack, TextField, Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useState } from 'react';

import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SendIcon from '@mui/icons-material/Send';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

import Logo from '../common/Logo';
import Reveal from '../common/Reveal';
import { ArchPattern, DotOrnament } from '../common/Ornament';
import { useAppSettings } from '../../context/AppSettingsContext';
import { useToast } from '../../context/ToastContext';
import { CONTACT } from '../../config/site';

const IVORY = '#FAF6EE';
const IVORY_SOFT = 'rgba(250,246,238,0.78)';
const COPPER_LIGHT = '#E8A183';

export default function Footer() {
  const { t, lang } = useAppSettings();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const year = new Date().getFullYear();

  const quickLinks = [
    { to: '/', label: t('navHome') },
    { to: '/menu', label: t('navMenu') },
    { to: '/about', label: t('navAbout') },
    { to: '/contact', label: t('navContact') },
    { to: '/faq', label: t('navFaq') },
  ];

  const categoryLinks = [
    { to: '/menu?category=appetizers', label: t('catAppetizers') },
    { to: '/menu?category=main-dishes', label: t('catMainDishes') },
    { to: '/menu?category=desserts', label: t('catDesserts') },
    { to: '/menu?category=drinks', label: t('catDrinks') },
  ];

  // الروابط من الإعداد المركزي؛ الفارغ منها يُعرض معطّلًا لا رابطًا عامًا مضللًا
  const socials = [
    { icon: InstagramIcon, href: CONTACT.socials.instagram, label: 'Instagram' },
    { icon: FacebookIcon, href: CONTACT.socials.facebook, label: 'Facebook' },
    { icon: XIcon, href: CONTACT.socials.x, label: 'X' },
    { icon: YouTubeIcon, href: CONTACT.socials.youtube, label: 'YouTube' },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast(t('newsletterInvalidEmail'), 'error');
      return;
    }
    showToast(t('newsletterSuccess'));
    setEmail('');
  };

  const linkSx = {
    color: IVORY_SOFT,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 1,
    minHeight: 32,
    transition: 'color 0.2s ease',
    '&::before': {
      content: '""',
      width: 5,
      height: 5,
      borderRadius: '50%',
      backgroundColor: 'rgba(232,161,131,0)',
      transition: 'background-color 0.2s ease',
      flexShrink: 0,
    },
    '&:hover': { color: IVORY },
    '&:hover::before': { backgroundColor: COPPER_LIGHT },
  };

  const headingSx = {
    color: IVORY,
    fontWeight: 800,
    fontSize: '16px',
    mb: 2,
  };

  return (
    <Box component="footer" sx={{ mt: 'auto', position: 'relative' }}>
      {/* منحنى علوي ينساب من خلفية الصفحة إلى أخضر الفوتر */}
      <Box aria-hidden="true" sx={{ lineHeight: 0, color: 'custom.brandDeep', mb: '-1px' }}>
        <Box
          component="svg"
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          sx={{ width: '100%', height: { xs: 28, md: 44 }, display: 'block' }}
        >
          <path
            d="M0,56 L0,34 C260,4 520,0 760,12 C1000,24 1220,40 1440,22 L1440,56 Z"
            fill="currentColor"
          />
        </Box>
      </Box>

      <Box sx={{ bgcolor: 'custom.brandDeep', color: IVORY, position: 'relative', overflow: 'hidden' }}>
        <ArchPattern
          color="rgba(250,246,238,0.07)"
          sx={{ width: 460, height: 560, bottom: -260, insetInlineEnd: -120 }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          {/* النشرة البريدية */}
          <Reveal>
            <Box
              sx={{
                mt: { xs: 3, md: 4 },
                borderRadius: { xs: '24px', md: '30px' },
                border: '1px solid rgba(250,246,238,0.16)',
                bgcolor: 'rgba(250,246,238,0.05)',
                px: { xs: 3, md: 5 },
                py: { xs: 3.5, md: 4.5 },
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                alignItems: { xs: 'stretch', md: 'center' },
                justifyContent: 'space-between',
                gap: { xs: 2.5, md: 4 },
              }}
            >
              <Box sx={{ maxWidth: 460 }}>
                <Typography variant="h4" component="h2" sx={{ color: IVORY, mb: 0.75 }}>
                  {t('footerNewsletterTitle')}
                </Typography>
                <Typography variant="body2" sx={{ color: IVORY_SOFT }}>
                  {t('footerNewsletterSubtitle')}
                </Typography>
              </Box>

              <Box
                component="form"
                onSubmit={handleSubscribe}
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: 1.5,
                  width: { xs: '100%', md: 440 },
                }}
              >
                <TextField
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('newsletterPlaceholder')}
                  fullWidth
                  slotProps={{ htmlInput: { 'aria-label': t('newsletterPlaceholder') } }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: IVORY,
                      borderRadius: '999px',
                      paddingInlineStart: 1,
                      '& fieldset': { borderColor: 'transparent' },
                      '&:hover fieldset': { borderColor: COPPER_LIGHT },
                      '&.Mui-focused': { boxShadow: '0 0 0 4px rgba(232,161,131,0.35)' },
                      '&.Mui-focused fieldset': { borderColor: COPPER_LIGHT },
                    },
                    '& input': { color: '#23281F', paddingInline: '18px' },
                  }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  color="secondary"
                  startIcon={<SendIcon sx={{ transform: lang === 'ar' ? 'scaleX(-1)' : undefined }} />}
                  sx={{ flexShrink: 0, minWidth: { xs: '100%', sm: 132 } }}
                >
                  {t('newsletterBtn')}
                </Button>
              </Box>
            </Box>
          </Reveal>

          {/* الأعمدة */}
          <Box
            sx={{
              pt: { xs: 5, md: 7 },
              pb: { xs: 4, md: 5 },
              display: 'grid',
              gridTemplateColumns: { xs: '1fr 1fr', md: '1.4fr 1fr 1fr 1.3fr' },
              gap: { xs: 3.5, md: 5 },
              alignItems: 'start',
            }}
          >
            <Box sx={{ gridColumn: { xs: 'span 2', md: 'span 1' } }}>
              <Logo height={54} forceWhite />
              <Typography variant="body2" sx={{ color: IVORY_SOFT, mt: 1.5, maxWidth: 280 }}>
                {t('heroEyebrow')}
              </Typography>
              <DotOrnament sx={{ mt: 2, mb: 2.5 }} />
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                {socials.map((s) => (
                  <IconButton
                    key={s.label}
                    component={s.href ? 'a' : 'button'}
                    href={s.href || undefined}
                    target={s.href ? '_blank' : undefined}
                    rel={s.href ? 'noopener noreferrer' : undefined}
                    disabled={!s.href}
                    aria-label={s.label}
                    sx={{
                      border: '1.5px solid rgba(250,246,238,0.28)',
                      color: IVORY,
                      '&:hover': {
                        backgroundColor: 'rgba(250,246,238,0.12)',
                        borderColor: COPPER_LIGHT,
                        color: COPPER_LIGHT,
                      },
                      '&.Mui-disabled': { color: 'rgba(250,246,238,0.4)', borderColor: 'rgba(250,246,238,0.16)' },
                    }}
                  >
                    <s.icon fontSize="small" />
                  </IconButton>
                ))}
              </Stack>
            </Box>

            <Box>
              <Typography sx={headingSx}>{t('footerQuickLinks')}</Typography>
              <Stack spacing={0.75}>
                {quickLinks.map((l) => (
                  <Link key={l.to} component={RouterLink} to={l.to} underline="none" variant="body2" sx={linkSx}>
                    {l.label}
                  </Link>
                ))}
              </Stack>
            </Box>

            <Box>
              <Typography sx={headingSx}>{t('footerCategories')}</Typography>
              <Stack spacing={0.75}>
                {categoryLinks.map((l) => (
                  <Link key={l.to} component={RouterLink} to={l.to} underline="none" variant="body2" sx={linkSx}>
                    {l.label}
                  </Link>
                ))}
              </Stack>
            </Box>

            <Box sx={{ gridColumn: { xs: 'span 2', md: 'span 1' } }}>
              <Typography sx={headingSx}>{t('footerContact')}</Typography>
              <Stack spacing={1.75}>
                <Stack direction="row" spacing={1.25} sx={{ alignItems: 'flex-start' }}>
                  <LocationOnIcon sx={{ fontSize: 20, color: COPPER_LIGHT, flexShrink: 0 }} />
                  <Typography variant="body2" sx={{ color: IVORY_SOFT }}>{CONTACT.address[lang]}</Typography>
                </Stack>
                <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
                  <PhoneIcon sx={{ fontSize: 20, color: COPPER_LIGHT, flexShrink: 0 }} />
                  <Link href={`tel:${CONTACT.phone}`} underline="hover" variant="body2" dir="ltr" sx={{ color: IVORY_SOFT }}>
                    {CONTACT.phone}
                  </Link>
                </Stack>
                <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
                  <EmailIcon sx={{ fontSize: 20, color: COPPER_LIGHT, flexShrink: 0 }} />
                  <Link
                    href={`mailto:${CONTACT.email}`}
                    underline="hover"
                    variant="body2"
                    sx={{ color: IVORY_SOFT, wordBreak: 'break-all' }}
                  >
                    {CONTACT.email}
                  </Link>
                </Stack>
                <Stack direction="row" spacing={1.25} sx={{ alignItems: 'flex-start' }}>
                  <AccessTimeIcon sx={{ fontSize: 20, color: COPPER_LIGHT, flexShrink: 0 }} />
                  <Typography variant="body2" sx={{ color: IVORY_SOFT }}>{CONTACT.hours[lang]}</Typography>
                </Stack>
              </Stack>
            </Box>
          </Box>

          {/* تنبيه النسخة التجريبية */}
          <Box
            sx={{
              display: 'flex',
              gap: 1.75,
              alignItems: 'flex-start',
              border: '1.5px dashed rgba(232,161,131,0.55)',
              borderRadius: '20px',
              px: { xs: 2.5, md: 3.5 },
              py: 2.5,
              mb: 4,
              bgcolor: 'rgba(185,95,67,0.10)',
            }}
          >
            <InfoOutlinedIcon sx={{ color: COPPER_LIGHT, fontSize: 24, flexShrink: 0, mt: 0.25 }} />
            <Box>
              <Typography variant="body2" sx={{ color: IVORY, fontWeight: 800, mb: 0.25 }}>
                {t('demoNoticeTitle')}
              </Typography>
              <Typography variant="body2" sx={{ color: IVORY_SOFT }}>
                {t('demoNoticeText')}
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ borderColor: 'rgba(250,246,238,0.14)' }} />
          <Box sx={{ py: 2.5, textAlign: 'center' }}>
            <Typography variant="body2" sx={{ color: IVORY_SOFT }}>
              {`© ${year} ${t('brandName')} — ${t('footerRights')}`}
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
