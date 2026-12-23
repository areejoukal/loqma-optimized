// src/components/seo/SEO.jsx
// عناوين وأوصاف meta لكل صفحة تأتي من مفاتيح الترجمة (meta*) في src/i18n/translations.js
import { Helmet } from 'react-helmet-async';
import { useAppSettings } from '../../context/AppSettingsContext';

import { SITE_URL } from '../../config/site';

const DEFAULT_IMAGE = `${SITE_URL}/images/products/grilled-chicken-1200.webp`;

const BRAND = { ar: 'لُقمة', en: 'LOQMA' };
const DEFAULT_TITLE = {
  ar: 'لُقمة | مطعم عربي — أطباق شامية وفلسطينية وقائمة طعام أونلاين',
  en: 'LOQMA | Arabic Restaurant — Levantine & Palestinian Dishes and Online Food Menu',
};
const DEFAULT_DESCRIPTION = {
  ar: 'لُقمة مطعم عربي في نسخة عرض تفاعلية: تصفّح قائمة طعام فيها مسخّن ومنسف ومقلوبة وكنافة نابلسية، وجرّب طلب الطعام أونلاين بأسعار وخيارات واضحة.',
  en: 'LOQMA is an Arabic restaurant in an interactive demo: browse a food menu of musakhan, mansaf, maqluba and Nabulsi kunafa, and try ordering food online with clear prices and options.',
};
const DEFAULT_IMAGE_ALT = {
  ar: 'طبق دجاج مشوي بالأعشاب مع أرز بالزعفران من قائمة طعام لُقمة',
  en: 'Herb grilled chicken with saffron rice from the LOQMA food menu',
};

function normalizePath(path) {
  const withSlash = path.startsWith('/') ? path : `/${path}`;
  return withSlash.length > 1 ? withSlash.replace(/\/+$/, '') : withSlash;
}

export default function SEO({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  imageAlt,
  type = 'website',
  jsonLd = null,
  noindex = false,
}) {
  const { lang } = useAppSettings();
  const brand = BRAND[lang] || BRAND.ar;

  const containsBrand = title && (title.includes('لُقمة') || title.includes('LOQMA'));
  const fullTitle = !title || title === brand
    ? DEFAULT_TITLE[lang] || DEFAULT_TITLE.ar
    : containsBrand
      ? title
      : `${title} | ${brand}`;
  const metaDescription = description || DEFAULT_DESCRIPTION[lang] || DEFAULT_DESCRIPTION.ar;
  const metaImageAlt = imageAlt || DEFAULT_IMAGE_ALT[lang] || DEFAULT_IMAGE_ALT.ar;
  const canonical = `${SITE_URL}${normalizePath(path)}`;
  const locale = lang === 'ar' ? 'ar_IL' : 'en_US';
  const alternateLocale = lang === 'ar' ? 'en_US' : 'ar_IL';

  return (
    <Helmet prioritizeSeoTags>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={brand} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={metaImageAlt} />
      <meta property="og:url" content={canonical} />
      <meta property="og:locale" content={locale} />
      <meta property="og:locale:alternate" content={alternateLocale} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={metaImageAlt} />

      {/* JSON-LD */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
}
