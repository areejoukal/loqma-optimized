// src/config/site.js
// إعدادات الموقع المركزية — المكان الوحيد لاستبدال النطاق وبيانات التواصل.
// عند النشر على نطاق جديد عيّن VITE_SITE_URL في بيئة النشر (Vercel)؛
// القيمة الافتراضية هي النطاق الحي الحالي حتى لا تنكسر الروابط قبل الحسم.
const envSiteUrl = import.meta.env?.VITE_SITE_URL;

export const SITE_URL = (envSiteUrl || 'https://loqma-optimized-lqxe.vercel.app').replace(/\/+$/, '');

// بيانات تواصل تجريبية (Demo) — استبدلها هنا فقط عند توفر بيانات حقيقية.
// الروابط الاجتماعية الفارغة تُعرض معطّلة بصريًا بدل توجيه الزائر لصفحات عامة.
export const CONTACT = {
  phone: '0592000000', // رقم تجريبي — يُستبدل برقم المطعم الحقيقي
  email: 'hello@loqma.restaurant', // بريد تجريبي
  address: {
    ar: 'شارع الرشيد، غزة، فلسطين',
    en: 'Al-Rashid Street, Gaza, Palestine',
  },
  hours: {
    ar: 'يوميًا 10:00 – 23:00',
    en: 'Daily 10:00 – 23:00',
  },
  socials: {
    instagram: '',
    facebook: '',
    x: '',
    youtube: '',
  },
};
