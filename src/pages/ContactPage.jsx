// src/pages/ContactPage.jsx
import { useState } from 'react';
import {
  Box, Button, Card, CardContent, Container, InputAdornment, Link, Stack, TextField, Typography,
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';
import ChatBubbleOutlinedIcon from '@mui/icons-material/ChatBubbleOutlined';
import SendIcon from '@mui/icons-material/Send';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { useAppSettings } from '../context/AppSettingsContext';
import { useToast } from '../context/ToastContext';
import SEO from '../components/seo/SEO';
import Reveal from '../components/common/Reveal';
import PageHeader from '../components/common/PageHeader';
import { CONTACT } from '../config/site';

export default function ContactPage() {
  const { t, lang } = useAppSettings();
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = t('contactNameRequired');
    if (!form.email.trim()) errs.email = t('contactEmailRequired');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = t('contactEmailInvalid');
    if (!form.message.trim()) errs.message = t('contactMessageRequired');
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    showToast(t('contactSuccess'));
    setForm({ name: '', email: '', message: '' });
  };

  const info = [
    { icon: LocationOnIcon, title: t('contactAddress'), value: CONTACT.address[lang] },
    { icon: PhoneIcon, title: t('contactPhone'), value: CONTACT.phone, href: `tel:${CONTACT.phone}`, ltr: true },
    { icon: EmailIcon, title: t('contactEmail'), value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: AccessTimeIcon, title: t('contactHours'), value: CONTACT.hours[lang] },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3.5, md: 5 }, pb: { xs: 7, md: 10 } }}>
      <SEO
        title={t('metaContactTitle')}
        description={t('metaContactDescription')}
        path="/contact"
      />

      <Reveal>
        <PageHeader
          eyebrow={t('brandName')}
          title={t('contactTitle')}
          subtitle={t('contactSubtitle')}
          align="center"
        />
      </Reveal>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 1.15fr)' },
          gap: { xs: 3, md: 4 },
          alignItems: 'start',
        }}
      >
        <Stack spacing={2}>
          {info.map((item, i) => (
            <Reveal key={item.title} delay={0.07 * i}>
              <Card
                sx={{
                  '&:hover': { boxShadow: '0 14px 30px rgba(53,69,47,0.12)', borderColor: 'custom.sandDeep' },
                }}
              >
                <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                  <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                    <Box
                      sx={{
                        width: 56,
                        height: 62,
                        flexShrink: 0,
                        borderRadius: '999px 999px 15px 15px',
                        bgcolor: 'custom.brandSoft',
                        border: '1.5px solid',
                        borderColor: 'custom.brandSage',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <item.icon sx={{ fontSize: 27, color: 'primary.main' }} />
                    </Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700 }}>
                        {item.title}
                      </Typography>
                      {item.href ? (
                        <Link
                          href={item.href}
                          underline="hover"
                          dir={item.ltr ? 'ltr' : undefined}
                          sx={{
                            display: 'block',
                            fontWeight: 800,
                            fontSize: '16.5px',
                            color: 'text.primary',
                            wordBreak: 'break-all',
                          }}
                        >
                          {item.value}
                        </Link>
                      ) : (
                        <Typography sx={{ fontWeight: 800, fontSize: '16.5px' }}>
                          {item.value}
                        </Typography>
                      )}
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Reveal>
          ))}

          {/* تنبيه النسخة التجريبية */}
          <Reveal delay={0.3}>
            <Box
              sx={{
                display: 'flex',
                gap: 1.75,
                alignItems: 'flex-start',
                border: '1.5px dashed',
                borderColor: 'custom.accent',
                borderRadius: '22px',
                bgcolor: 'custom.accentSoft',
                px: 3,
                py: 2.5,
              }}
            >
              <InfoOutlinedIcon sx={{ color: 'custom.accentStrong', fontSize: 24, flexShrink: 0, mt: 0.25 }} />
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 800, mb: 0.25 }}>
                  {t('demoNoticeTitle')}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {t('demoNoticeText')}
                </Typography>
              </Box>
            </Box>
          </Reveal>
        </Stack>

        <Reveal delay={0.15}>
          <Card sx={{ bgcolor: 'custom.brandSubtle', borderColor: 'custom.sand' }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Box component="form" onSubmit={handleSubmit} noValidate>
                <Stack spacing={2.5}>
                  <TextField
                    label={t('contactFormName')}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    error={!!errors.name}
                    helperText={errors.name}
                    fullWidth
                    autoComplete="name"
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <PersonOutlinedIcon sx={{ color: 'custom.brandMoss' }} />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                  <TextField
                    label={t('contactFormEmail')}
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    error={!!errors.email}
                    helperText={errors.email}
                    fullWidth
                    autoComplete="email"
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <MailOutlinedIcon sx={{ color: 'custom.brandMoss' }} />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                  <TextField
                    label={t('contactFormMessage')}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    error={!!errors.message}
                    helperText={errors.message}
                    multiline
                    rows={5}
                    fullWidth
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start" sx={{ alignSelf: 'flex-start', mt: 1.75 }}>
                            <ChatBubbleOutlinedIcon sx={{ color: 'custom.brandMoss' }} />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    color="secondary"
                    size="large"
                    startIcon={<SendIcon sx={{ transform: lang === 'ar' ? 'scaleX(-1)' : undefined }} />}
                  >
                    {t('contactFormSend')}
                  </Button>
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Reveal>
      </Box>
    </Container>
  );
}
