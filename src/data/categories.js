// src/data/categories.js
// تصنيفات قائمة الطعام — الاسم عبر مفاتيح الترجمة (nameKey)، والوصف لبيانات SEO المنظمة
export const categories = [
  {
    id: 'appetizers',
    name: { ar: 'المقبلات والسلطات', en: 'Appetizers & Salads' },
    nameKey: 'catAppetizers',
    description: {
      ar: 'مقبلات وسلطات شامية مثل الحمص بالطحينة والتبولة والفتوش والفلافل وورق العنب.',
      en: 'Levantine appetizers and salads such as hummus with tahini, tabbouleh, fattoush, falafel and stuffed grape leaves.',
    },
  },
  {
    id: 'main-dishes',
    name: { ar: 'الأطباق الرئيسية', en: 'Main Dishes' },
    nameKey: 'catMainDishes',
    description: {
      ar: 'أطباق رئيسية فلسطينية وشامية مثل المسخّن والمنسف والمقلوبة والشيش طاووق والكباب المشوي.',
      en: 'Palestinian and Levantine main dishes such as musakhan, mansaf, maqluba, shish tawook and grilled kebab.',
    },
  },
  {
    id: 'desserts',
    name: { ar: 'الحلويات العربية', en: 'Arabic Desserts' },
    nameKey: 'catDesserts',
    description: {
      ar: 'حلويات عربية مثل الكنافة النابلسية والبقلاوة بالفستق والمهلبية وحلاوة الجبن.',
      en: 'Arabic desserts such as Nabulsi kunafa, pistachio baklava, muhallebi and halawet el jibn.',
    },
  },
  {
    id: 'drinks',
    name: { ar: 'المشروبات', en: 'Drinks' },
    nameKey: 'catDrinks',
    description: {
      ar: 'مشروبات منعشة وتقليدية مثل الليمون بالنعنع والقهوة العربية والشاي بالنعنع والعيران.',
      en: 'Refreshing and traditional drinks such as mint lemonade, Arabic coffee, mint tea and ayran.',
    },
  },
];
