// src/utils/structuredData.js
// بيانات منظمة صادقة لنسخة العرض: بلا عنوان/هاتف/ساعات عمل/تقييمات مخترعة،
// والأسعار والتوفر من بيانات المنتجات نفسها.
import { SITE_URL } from '../config/site.js';

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'LOQMA | لُقمة',
  description:
    'مطعم عربي في نسخة عرض Frontend تجريبية — قائمة طعام بأطباق شامية وفلسطينية مثل المسخّن والمنسف والمقلوبة والكنافة النابلسية، وتجربة طلب طعام أونلاين تفاعلية.',
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.svg`,
  image: `${SITE_URL}/images/products/grilled-chicken-1200.webp`,
  servesCuisine: ['Palestinian', 'Levantine', 'Arabic', 'Middle Eastern'],
  hasMenu: `${SITE_URL}/menu`,
  acceptsReservations: false,
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'LOQMA | لُقمة',
  alternateName: 'لُقمة',
  url: SITE_URL,
  inLanguage: ['ar', 'en'],
  // لا SearchAction: بحث القائمة داخلي ولا يقرأ معامل q من الرابط
};

function menuItemSchema(product, lang) {
  return {
    '@type': 'MenuItem',
    name: product.name[lang],
    description: product.description[lang],
    image: `${SITE_URL}/images/products/${product.slug}-1200.webp`,
    url: `${SITE_URL}/menu/${product.slug}`,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'ILS',
      url: `${SITE_URL}/menu/${product.slug}`,
      availability: product.available
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  };
}

export function productSchema(product, lang = 'ar') {
  return {
    '@context': 'https://schema.org',
    ...menuItemSchema(product, lang),
  };
}

// قائمة الطعام كاملة بأقسامها — تُستخدم في صفحة القائمة
export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
