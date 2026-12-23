// src/components/layout/Navbar.jsx
import { useEffect, useState } from 'react';
import {
  AppBar, Badge, Box, Button, Container, Divider, Drawer, IconButton, Link,
  List, ListItem, ListItemButton, ListItemIcon, ListItemText, Stack, Toolbar, Typography,
} from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import Logo from '../common/Logo';
import { ArchPattern } from '../common/Ornament';

import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import RestaurantMenuOutlinedIcon from '@mui/icons-material/RestaurantMenuOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ContactMailOutlinedIcon from '@mui/icons-material/ContactMailOutlined';
import HelpOutlinedIcon from '@mui/icons-material/HelpOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import LanguageIcon from '@mui/icons-material/Language';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

import { useAppSettings } from '../../context/AppSettingsContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCartDrawer } from '../../context/CartDrawerContext';
import { CONTACT } from '../../config/site';

export default function Navbar() {
  const { t, mode, toggleMode, toggleLang, lang, isRtl } = useAppSettings();
  const { totalQuantity } = useCart();
  const { count: wishCount } = useWishlist();
  const { openDrawer } = useCartDrawer();
  const location = useLocation();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // شفاف فوق بطل الرئيسية، زجاجي صلب عند التمرير أو في بقية الصفحات
  const overHero = location.pathname === '/' && !scrolled;

  const navItems = [
    { to: '/', label: t('navHome'), icon: HomeOutlinedIcon },
    { to: '/menu', label: t('navMenu'), icon: RestaurantMenuOutlinedIcon },
    { to: '/about', label: t('navAbout'), icon: InfoOutlinedIcon },
    { to: '/contact', label: t('navContact'), icon: ContactMailOutlinedIcon },
  ];
  const drawerItems = [
    ...navItems,
    { to: '/faq', label: t('navFaq'), icon: HelpOutlinedIcon },
  ];

  const iconSx = overHero
    ? {
        color: '#FAF6EE',
        '&:hover': { backgroundColor: 'rgba(250,246,238,0.16)', color: '#FFFFFF' },
      }
    : undefined;

  return (
    <AppBar
      position="fixed"
      sx={{
        backdropFilter: overHero ? 'none' : 'blur(14px) saturate(1.2)',
        WebkitBackdropFilter: overHero ? 'none' : 'blur(14px) saturate(1.2)',
        backgroundColor: overHero ? 'transparent' : 'custom.navGlass',
        borderBottom: '1px solid',
        borderColor: overHero ? 'transparent' : 'custom.border',
        boxShadow: overHero || !scrolled ? 'none' : '0 6px 24px rgba(53,69,47,0.10)',
        transition: 'background-color 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{ minHeight: { xs: 64, md: 76 }, justifyContent: 'space-between', gap: 1 }}
        >
          <Stack direction="row" sx={{ alignItems: 'center', gap: 0.5 }}>
            <IconButton
              sx={{ display: { xs: 'inline-flex', md: 'none' }, ...iconSx }}
              onClick={() => setMobileMenu(true)}
              aria-label={t('menuAriaLabel')}
            >
              <MenuIcon />
            </IconButton>
            <Logo height={50} forceWhite={overHero} />
          </Stack>

          <Box
            component="nav"
            aria-label={t('menuAriaLabel')}
            sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, alignItems: 'center' }}
          >
            {navItems.map((item) => {
              const isActive = item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);
              return (
                <Button
                  key={item.to}
                  component={RouterLink}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  sx={{
                    minHeight: 44,
                    paddingInline: '18px',
                    fontSize: '15px',
                    fontWeight: isActive ? 800 : 600,
                    color: overHero
                      ? '#FAF6EE'
                      : isActive ? 'primary.main' : 'text.secondary',
                    backgroundColor: isActive
                      ? overHero ? 'rgba(250,246,238,0.18)' : 'custom.brandSoft'
                      : 'transparent',
                    position: 'relative',
                    '&:hover': {
                      backgroundColor: overHero ? 'rgba(250,246,238,0.14)' : 'custom.brandSoft',
                      color: overHero ? '#FFFFFF' : 'primary.main',
                    },
                    '&::after': isActive
                      ? {
                          content: '""',
                          position: 'absolute',
                          bottom: 7,
                          insetInlineStart: '50%',
                          transform: 'translateX(-50%)',
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          backgroundColor: 'custom.accent',
                        }
                      : undefined,
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
          </Box>

          <Stack direction="row" sx={{ alignItems: 'center', gap: 0.25 }}>
            <IconButton
              onClick={toggleMode}
              aria-label={t('toggleTheme')}
              sx={{ display: { xs: 'none', sm: 'inline-flex' }, ...iconSx }}
            >
              {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
            <IconButton
              onClick={toggleLang}
              aria-label={t('switchLanguage')}
              sx={{ display: { xs: 'none', sm: 'inline-flex' }, ...iconSx }}
            >
              <LanguageIcon />
            </IconButton>
            <IconButton component={RouterLink} to="/wishlist" aria-label={t('wishlistTitle')} sx={iconSx}>
              <Badge badgeContent={wishCount} color="error" max={99}>
                <FavoriteBorderIcon />
              </Badge>
            </IconButton>
            <IconButton onClick={openDrawer} aria-label={t('cartAriaLabel')} sx={iconSx}>
              <Badge badgeContent={totalQuantity} color="secondary" max={99}>
                <ShoppingBagOutlinedIcon />
              </Badge>
            </IconButton>
          </Stack>
        </Toolbar>
      </Container>

      {/* قائمة الجوال الجانبية */}
      <Drawer
        anchor={isRtl ? 'right' : 'left'}
        open={mobileMenu}
        onClose={() => setMobileMenu(false)}
        slotProps={{
          paper: {
            sx: {
              width: 'min(86vw, 340px)',
              display: 'flex',
              flexDirection: 'column',
              borderStartEndRadius: 28,
              borderEndEndRadius: 28,
              overflow: 'hidden',
            },
          },
        }}
      >
        {/* رأس القائمة: أخضر غابي مسطح مع أقواس زخرفية */}
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            bgcolor: 'custom.brandDeep',
            color: '#FAF6EE',
            px: 3,
            pt: 3.5,
            pb: 3,
          }}
        >
          <ArchPattern
            color="rgba(250,246,238,0.14)"
            sx={{ width: 240, height: 300, top: -120, insetInlineEnd: -80 }}
          />
          <IconButton
            onClick={() => setMobileMenu(false)}
            aria-label={t('close')}
            sx={{
              position: 'absolute',
              top: 10,
              insetInlineEnd: 10,
              color: '#FAF6EE',
              zIndex: 2,
              '&:hover': { backgroundColor: 'rgba(250,246,238,0.15)', color: '#FFFFFF' },
            }}
          >
            <CloseIcon />
          </IconButton>
          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Box onClick={() => setMobileMenu(false)} sx={{ display: 'inline-block' }}>
              <Logo height={52} forceWhite />
            </Box>
            <Typography variant="body2" sx={{ color: 'rgba(250,246,238,0.82)', mt: 0.5 }}>
              {t('heroEyebrow')}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ flex: 1, overflowY: 'auto', py: 2 }}>
          <List sx={{ px: 2 }}>
            {drawerItems.map((item) => {
              const isActive = item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);
              const Icon = item.icon;
              return (
                <ListItem key={item.to} disablePadding sx={{ mb: 0.75 }}>
                  <ListItemButton
                    component={RouterLink}
                    to={item.to}
                    onClick={() => setMobileMenu(false)}
                    aria-current={isActive ? 'page' : undefined}
                    sx={{
                      borderRadius: '16px',
                      px: 2,
                      backgroundColor: isActive ? 'custom.brandSoft' : 'transparent',
                      color: isActive ? 'primary.main' : 'text.primary',
                      '&:hover': { backgroundColor: 'custom.brandSoft' },
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 44,
                        color: isActive ? 'custom.accentStrong' : 'text.secondary',
                      }}
                    >
                      <Icon />
                    </ListItemIcon>
                    <ListItemText
                      primary={item.label}
                      slotProps={{
                        primary: { fontWeight: isActive ? 800 : 600, fontSize: '16px' },
                      }}
                    />
                    {isActive && (
                      <Box
                        aria-hidden="true"
                        sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: 'custom.accent' }}
                      />
                    )}
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>

          <Divider sx={{ my: 2, mx: 3 }} />

          <List sx={{ px: 2 }}>
            <ListItem disablePadding sx={{ mb: 0.75 }}>
              <ListItemButton
                component={RouterLink}
                to="/wishlist"
                onClick={() => setMobileMenu(false)}
                sx={{ borderRadius: '16px', px: 2, '&:hover': { backgroundColor: 'custom.brandSoft' } }}
              >
                <ListItemIcon sx={{ minWidth: 44, color: 'text.secondary' }}>
                  <Badge badgeContent={wishCount} color="error" max={99}>
                    <FavoriteBorderIcon />
                  </Badge>
                </ListItemIcon>
                <ListItemText
                  primary={t('wishlistTitle')}
                  slotProps={{ primary: { fontWeight: 600, fontSize: '16px' } }}
                />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => {
                  setMobileMenu(false);
                  openDrawer();
                }}
                sx={{ borderRadius: '16px', px: 2, '&:hover': { backgroundColor: 'custom.brandSoft' } }}
              >
                <ListItemIcon sx={{ minWidth: 44, color: 'text.secondary' }}>
                  <Badge badgeContent={totalQuantity} color="secondary" max={99}>
                    <ShoppingBagOutlinedIcon />
                  </Badge>
                </ListItemIcon>
                <ListItemText
                  primary={t('navCart')}
                  slotProps={{ primary: { fontWeight: 600, fontSize: '16px' } }}
                />
              </ListItemButton>
            </ListItem>
          </List>

          <Divider sx={{ my: 2, mx: 3 }} />

          {/* تواصل سريع من إعدادات الموقع */}
          <Stack spacing={1.25} sx={{ px: 4 }}>
            <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
              <PhoneIcon sx={{ fontSize: 19, color: 'custom.accentStrong' }} />
              <Link href={`tel:${CONTACT.phone}`} underline="hover" color="textSecondary" variant="body2" dir="ltr">
                {CONTACT.phone}
              </Link>
            </Stack>
            <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
              <EmailIcon sx={{ fontSize: 19, color: 'custom.accentStrong' }} />
              <Link
                href={`mailto:${CONTACT.email}`}
                underline="hover"
                color="textSecondary"
                variant="body2"
                sx={{ wordBreak: 'break-all' }}
              >
                {CONTACT.email}
              </Link>
            </Stack>
            <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
              <AccessTimeIcon sx={{ fontSize: 19, color: 'custom.accentStrong' }} />
              <Typography variant="body2" color="textSecondary">{CONTACT.hours[lang]}</Typography>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ borderTop: '1px solid', borderColor: 'custom.border', p: 2.5, bgcolor: 'custom.sandSoft' }}>
          <Stack direction="row" spacing={1.5}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
              onClick={toggleMode}
              sx={{ bgcolor: 'background.paper' }}
            >
              {t('toggleTheme')}
            </Button>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<LanguageIcon />}
              onClick={toggleLang}
              sx={{ bgcolor: 'background.paper' }}
            >
              {t('switchLanguage')}
            </Button>
          </Stack>
        </Box>
      </Drawer>
    </AppBar>
  );
}
