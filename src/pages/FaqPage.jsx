// src/pages/FaqPage.jsx
import {
  Accordion, AccordionDetails, AccordionSummary, Box, Button, Container, Stack, Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Link as RouterLink } from 'react-router-dom';
import { useAppSettings } from '../context/AppSettingsContext';
import SEO from '../components/seo/SEO';
import Reveal from '../components/common/Reveal';
import PageHeader from '../components/common/PageHeader';
import { faqSchema } from '../utils/structuredData';

export default function FaqPage() {
  const { t } = useAppSettings();

  const faqs = [
    { q: t('faq1Q'), a: t('faq1A') },
    { q: t('faq2Q'), a: t('faq2A') },
    { q: t('faq3Q'), a: t('faq3A') },
    { q: t('faq4Q'), a: t('faq4A') },
    { q: t('faq5Q'), a: t('faq5A') },
    { q: t('faq6Q'), a: t('faq6A') },
    { q: t('faq7Q'), a: t('faq7A') },
    { q: t('faq8Q'), a: t('faq8A') },
  ];

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3.5, md: 5 }, pb: { xs: 7, md: 10 } }}>
      <SEO
        title={t('metaFaqTitle')}
        description={t('metaFaqDescription')}
        path="/faq"
        jsonLd={faqSchema(faqs)}
      />

      <Reveal>
        <PageHeader
          eyebrow={t('brandName')}
          title={t('faqTitle')}
          subtitle={t('faqSubtitle')}
          align="center"
        />
      </Reveal>

      <Stack spacing={2}>
        {faqs.map((faq, i) => (
          <Reveal key={faq.q} delay={0.04 * i}>
            <Accordion defaultExpanded={i === 0}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                  <Box
                    aria-hidden="true"
                    sx={{
                      width: 38,
                      height: 42,
                      flexShrink: 0,
                      borderRadius: '999px 999px 11px 11px',
                      bgcolor: 'custom.sandSoft',
                      border: '1.5px solid',
                      borderColor: 'custom.sand',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '15px',
                      color: 'custom.accentStrong',
                    }}
                  >
                    {i + 1}
                  </Box>
                  <Typography variant="body1" sx={{ fontWeight: 800, fontSize: { xs: '15.5px', md: '16.5px' } }}>
                    {faq.q}
                  </Typography>
                </Stack>
              </AccordionSummary>
              <AccordionDetails>
                <Typography
                  variant="body1"
                  color="textSecondary"
                  sx={{ lineHeight: 1.9, paddingInlineStart: { xs: 0, sm: '54px' } }}
                >
                  {faq.a}
                </Typography>
              </AccordionDetails>
            </Accordion>
          </Reveal>
        ))}
      </Stack>

      <Reveal delay={0.2}>
        <Box
          sx={{
            mt: 5,
            textAlign: 'center',
            borderRadius: '26px',
            bgcolor: 'custom.brandSubtle',
            border: '1px solid',
            borderColor: 'custom.border',
            px: 3,
            py: 4,
          }}
        >
          <Typography variant="h4" component="h2" sx={{ mb: 1 }}>{t('contactTitle')}</Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 2.5 }}>
            {t('contactSubtitle')}
          </Typography>
          <Button component={RouterLink} to="/contact" variant="contained" size="large">
            {t('navContact')}
          </Button>
        </Box>
      </Reveal>
    </Container>
  );
}
