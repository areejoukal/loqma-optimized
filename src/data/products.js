// src/data/products.js
// 26 منتجًا (25 متاحًا) — الصور WebP بعروض متدرجة في /public/images/products/
// لكل منتج نسخ -400 و-800 و-1200، والافتراضية للعرض هي -800.

const IMG = (slug) => `/images/products/${slug}-800.webp`;

export const products = [
  // ——— المقبلات (6) ———
  {
    id: 'app-001', slug: 'hummus',
    name: { ar: 'حمص بالطحينة', en: 'Hummus with Tahini' },
    description: { ar: 'حمص بالطحينة بقوام كريمي ناعم، يعلوه زيت زيتون بكر وبقدونس طازج، ويُقدّم مع خبز طابون دافئ. من أشهر المقبلات الشامية على أي مائدة عربية.', en: 'Silky, creamy hummus with tahini, topped with extra virgin olive oil and fresh parsley, served with warm taboon bread — a beloved Levantine appetizer on any Arabic table.' },
    categoryId: 'appetizers', price: 18,
    image: IMG('hummus'),
    alt: { ar: 'طبق حمص بالطحينة', en: 'Hummus with tahini dish' },
    available: true, featured: true, isPopular: true,
    options: [
      { id: 'size-reg', type: 'size', name: { ar: 'حجم عادي', en: 'Regular' }, priceDelta: 0 },
      { id: 'size-lg', type: 'size', name: { ar: 'حجم كبير', en: 'Large' }, priceDelta: 6 },
      { id: 'extra-pita', type: 'extra', name: { ar: 'خبز إضافي', en: 'Extra Pita' }, priceDelta: 3 },
    ],
  },
  {
    id: 'app-002', slug: 'mutabbal',
    name: { ar: 'متبل باذنجان', en: 'Mutabbal Eggplant' },
    description: { ar: 'باذنجان مشوي على الفحم يُهرس مع طحينة وليمون ويُزيّن ببذور الرمان، بنكهة دخانية غنية تليق ببداية المائدة الشامية.', en: 'Charcoal-grilled eggplant mashed with tahini and lemon and finished with pomegranate seeds — a rich, smoky Levantine starter.' },
    categoryId: 'appetizers', price: 20,
    image: IMG('mutabbal'),
    alt: { ar: 'طبق متبل باذنجان', en: 'Mutabbal eggplant dish' },
    available: true, featured: false, isPopular: false,
  },
  {
    id: 'app-003', slug: 'tabbouleh',
    name: { ar: 'تبولة', en: 'Tabbouleh' },
    description: { ar: 'تبولة شامية ببقدونس طازج مفروم ناعم مع برغل وطماطم ونعنع وعصرة ليمون، تُقدّم باردة ومنعشة إلى جانب الأطباق الرئيسية.', en: 'Levantine tabbouleh of finely chopped fresh parsley with bulgur, tomato, mint and a squeeze of lemon, served chilled and refreshing beside the mains.' },
    categoryId: 'appetizers', price: 16,
    image: IMG('tabbouleh'),
    alt: { ar: 'طبق تبولة', en: 'Tabbouleh dish' },
    available: true, featured: false, isPopular: true,
  },
  {
    id: 'app-004', slug: 'falafel',
    name: { ar: 'فلافل', en: 'Falafel' },
    description: { ar: 'أقراص فلافل مقرمشة من الخارج وطرية من الداخل، تُقدّم مع صلصة طحينة وبقدونس. خيار نباتي محبوب في المقبلات العربية.', en: 'Falafel balls crisp on the outside and tender inside, served with tahini sauce and parsley — a favorite vegetarian Arabic appetizer.' },
    categoryId: 'appetizers', price: 15,
    image: IMG('falafel'),
    alt: { ar: 'أقراص فلافل', en: 'Falafel balls' },
    available: true, featured: false, isPopular: false,
  },
  {
    id: 'app-005', slug: 'warak-enab',
    name: { ar: 'ورق عنب', en: 'Stuffed Grape Leaves' },
    description: { ar: 'ورق عنب ملفوف بعناية ومحشي بالأرز والخضار، مع زيت زيتون وليمون يمنحانه حموضة خفيفة شهية.', en: 'Carefully rolled grape leaves stuffed with rice and vegetables, brightened with olive oil and lemon for a gentle, appetizing tang.' },
    categoryId: 'appetizers', price: 22,
    image: IMG('warak-enab'),
    alt: { ar: 'ورق عنب محشي', en: 'Stuffed grape leaves' },
    available: true, featured: true, isPopular: false,
  },
  {
    id: 'app-006', slug: 'fattoush',
    name: { ar: 'فتوش', en: 'Fattoush' },
    description: { ar: 'فتوش شامي بخضار طازجة وخبز مقرمش، مع سمّاق ودبس رمان يوازنان بين الحموضة والقرمشة في كل لقمة.', en: 'Levantine fattoush of fresh vegetables and crispy bread with sumac and pomegranate molasses, balancing tang and crunch in every bite.' },
    categoryId: 'appetizers', price: 19,
    image: IMG('fattoush'),
    alt: { ar: 'طبق فتوش', en: 'Fattoush salad' },
    available: true, featured: false, isPopular: false,
  },

  // ——— الأطباق الرئيسية (8) ———
  {
    id: 'main-001', slug: 'grilled-chicken',
    name: { ar: 'دجاج مشوي بالأعشاب', en: 'Herb Grilled Chicken' },
    description: { ar: 'نصف دجاجة مشوية على الفحم ومتبلة بالزعتر وإكليل الجبل، تُقدّم مع أرز بالزعفران وخضار مشوية لطبق رئيسي متكامل.', en: 'Half a charcoal-grilled chicken marinated with thyme and rosemary, served with saffron rice and grilled vegetables for a complete main dish.' },
    categoryId: 'main-dishes', price: 35,
    image: IMG('grilled-chicken'),
    alt: { ar: 'طبق دجاج مشوي مع الأرز', en: 'Grilled chicken with rice' },
    available: true, featured: true, isPopular: true,
    options: [
      { id: 'half', type: 'size', name: { ar: 'نصف دجاجة', en: 'Half Chicken' }, priceDelta: 0 },
      { id: 'whole', type: 'size', name: { ar: 'دجاجة كاملة', en: 'Whole Chicken' }, priceDelta: 15 },
      { id: 'extra-rice', type: 'extra', name: { ar: 'أرز إضافي', en: 'Extra Rice' }, priceDelta: 5 },
    ],
  },
  {
    id: 'main-002', slug: 'lamb-mansaf',
    name: { ar: 'منسف لحم', en: 'Lamb Mansaf' },
    description: { ar: 'منسف لحم بموزة غنم طرية على أرز أبيض، تُسكب فوقه صلصة الجميد ويُزيّن باللوز والصنوبر المحمّص وخبز الشريك. طبق المناسبات الأشهر على المائدة العربية.', en: 'Lamb mansaf with a tender shank over white rice, ladled with jameed sauce and topped with toasted almonds, pine nuts and shrak bread — the celebratory centerpiece of the Arabic table.' },
    categoryId: 'main-dishes', price: 55,
    image: IMG('lamb-mansaf'),
    alt: { ar: 'طبق منسف لحم', en: 'Lamb mansaf dish' },
    available: true, featured: true, isPopular: true,
    options: [
      { id: 'single', type: 'size', name: { ar: 'حصة فردية', en: 'Single' }, priceDelta: 0 },
      { id: 'double', type: 'size', name: { ar: 'حصة مضاعفة', en: 'Double' }, priceDelta: 25 },
    ],
  },
  {
    id: 'main-003', slug: 'kebab',
    name: { ar: 'كباب لحم مشوي', en: 'Grilled Meat Kebab' },
    description: { ar: 'أسياخ كباب لحم مشوية على الفحم حتى تتحمّر، تُقدّم مع طماطم وبصل مشوي وبصل بالسمّاق.', en: 'Charcoal-grilled meat kebab skewers, served with grilled tomato and onion and sumac onions.' },
    categoryId: 'main-dishes', price: 45,
    image: IMG('kebab'),
    alt: { ar: 'أسياخ كباب لحم مشوي', en: 'Grilled meat kebab skewers' },
    available: true, featured: false, isPopular: true,
  },
  {
    id: 'main-004', slug: 'shish-tawook',
    name: { ar: 'شيش طاووق', en: 'Shish Tawook' },
    description: { ar: 'قطع دجاج شيش طاووق متبلة بالزبادي والثوم ومشوية على الفحم، تُقدّم مع صلصة ثوم وخبز مشوي.', en: 'Shish tawook chicken pieces marinated in yogurt and garlic and charcoal-grilled, served with garlic sauce and grilled pita.' },
    categoryId: 'main-dishes', price: 40,
    image: IMG('shish-tawook'),
    alt: { ar: 'شيش طاووق مشوي', en: 'Grilled shish tawook' },
    available: true, featured: false, isPopular: false,
  },
  {
    id: 'main-005', slug: 'musakhan',
    name: { ar: 'مسخّن', en: 'Musakhan' },
    description: { ar: 'مسخّن فلسطيني أصيل: دجاج مشوي على خبز طابون مغموس بزيت الزيتون، مع بصل بالسمّاق وصنوبر محمّص يتوّج كل لقمة.', en: 'Authentic Palestinian musakhan: roasted chicken over olive-oil-soaked taboon bread with sumac onions and toasted pine nuts crowning every bite.' },
    categoryId: 'main-dishes', price: 42,
    image: IMG('musakhan'),
    alt: { ar: 'طبق مسخّن فلسطيني', en: 'Palestinian musakhan dish' },
    available: true, featured: true, isPopular: false,
  },
  {
    id: 'main-006', slug: 'maqluba',
    name: { ar: 'مقلوبة', en: 'Maqluba' },
    description: { ar: 'مقلوبة تُقلب على الصينية بأرز ودجاج وباذنجان، مزيّنة بالصنوبر والبقدونس وتُقدّم مع لبن. من أطباق العائلة الفلسطينية والشامية المحبوبة.', en: 'Maqluba flipped onto the platter — rice with chicken and eggplant, garnished with pine nuts and parsley and served with yogurt, a beloved Palestinian and Levantine family dish.' },
    categoryId: 'main-dishes', price: 38,
    image: IMG('maqluba'),
    alt: { ar: 'طبق مقلوبة', en: 'Maqluba dish' },
    available: true, featured: false, isPopular: false,
  },
  {
    id: 'main-007', slug: 'shawarma-plate',
    name: { ar: 'طبق شاورما دجاج', en: 'Chicken Shawarma Plate' },
    description: { ar: 'طبق شاورما دجاج مقطعة شرائح رقيقة، مع بطاطا مقلية ومخلل وصلصة طحينة وخبز.', en: 'A chicken shawarma plate of thinly sliced shawarma with french fries, pickles, tahini sauce and flatbread.' },
    categoryId: 'main-dishes', price: 44,
    image: IMG('shawarma-plate'),
    alt: { ar: 'طبق شاورما دجاج', en: 'Chicken shawarma plate' },
    available: false, featured: false, isPopular: true,
  },
  {
    id: 'main-008', slug: 'fish-sayadieh',
    name: { ar: 'صيادية سمك', en: 'Fish Sayadieh' },
    description: { ar: 'صيادية سمك مقلي أو مشوي على أرز بني متبل بالكمون، مع بصل مكرمل ولوز محمّص يضفيان عمقًا وقرمشة.', en: 'Fish sayadieh — fried or grilled fish over cumin-spiced brown rice with caramelized onions and toasted almonds for depth and crunch.' },
    categoryId: 'main-dishes', price: 48,
    image: IMG('fish-sayadieh'),
    alt: { ar: 'طبق صيادية سمك', en: 'Fish sayadieh dish' },
    available: true, featured: false, isPopular: false,
  },

  // ——— الحلويات (6) ———
  {
    id: 'des-001', slug: 'kunafa',
    name: { ar: 'كنافة نابلسية', en: 'Nabulsi Kunafa' },
    description: { ar: 'كنافة نابلسية ذهبية بالجبن الذائب، تُسكب عليها القطر الساخن وتُزيّن بالفستق الحلبي المجروش، وتُقدّم دافئة. خاتمة حلوة لأي وجبة عربية.', en: 'Golden Nabulsi kunafa with melted cheese, poured with hot syrup and sprinkled with crushed pistachios, served warm — the sweet finale to any Arabic meal.' },
    categoryId: 'desserts', price: 25,
    image: IMG('kunafa'),
    alt: { ar: 'طبق كنافة نابلسية', en: 'Nabulsi kunafa' },
    available: true, featured: true, isPopular: true,
  },
  {
    id: 'des-002', slug: 'baklava',
    name: { ar: 'بقلاوة', en: 'Baklava' },
    description: { ar: 'بقلاوة بالفستق الحلبي في طبقات رقيقة من العجين، مع عسل وقطر يمنحانها لمعانًا وحلاوة متوازنة.', en: 'Pistachio baklava in delicate pastry layers with honey and syrup for shine and balanced sweetness.' },
    categoryId: 'desserts', price: 22,
    image: IMG('baklava'),
    alt: { ar: 'قطع بقلاوة بالفستق', en: 'Pistachio baklava pieces' },
    available: true, featured: false, isPopular: false,
  },
  {
    id: 'des-003', slug: 'muhallebi',
    name: { ar: 'مهلبية', en: 'Muhallebi' },
    description: { ar: 'مهلبية كريمية بحليب وماء ورد، مزيّنة بالفستق الحلبي وتُقدّم باردة لحلوى عربية خفيفة ومنعشة.', en: 'Creamy muhallebi milk pudding with rose water and pistachios, served chilled — a light, refreshing Arabic dessert.' },
    categoryId: 'desserts', price: 18,
    image: IMG('muhallebi'),
    alt: { ar: 'كوب مهلبية', en: 'Muhallebi cup' },
    available: true, featured: false, isPopular: false,
  },
  {
    id: 'des-004', slug: 'basbousa',
    name: { ar: 'بسبوسة', en: 'Basbousa' },
    description: { ar: 'بسبوسة بالسميد مشبعة بالقطر ومزيّنة بلوز محمّص، تُقدّم دافئة أو باردة مع القهوة العربية.', en: 'Semolina basbousa soaked in syrup and topped with roasted almonds, served warm or cold alongside Arabic coffee.' },
    categoryId: 'desserts', price: 16,
    image: IMG('basbousa'),
    alt: { ar: 'قطع بسبوسة', en: 'Basbousa pieces' },
    available: true, featured: false, isPopular: false,
  },
  {
    id: 'des-005', slug: 'umm-ali',
    name: { ar: 'أم علي', en: 'Umm Ali' },
    description: { ar: 'أم علي ساخنة بالحليب والعجين والمكسرات، مع قرفة وزبيب يمنحانها دفئًا وغنى في كل ملعقة.', en: 'Hot umm ali of milk, pastry and nuts with cinnamon and raisins, warm and rich in every spoonful.' },
    categoryId: 'desserts', price: 24,
    image: IMG('umm-ali'),
    alt: { ar: 'طبق أم علي', en: 'Umm Ali dish' },
    available: true, featured: true, isPopular: false,
  },
  {
    id: 'des-006', slug: 'halawet-el-jibn',
    name: { ar: 'حلاوة الجبن', en: 'Halawet El Jibn' },
    description: { ar: 'حلاوة الجبن في لفائف جبن حلوة طرية، مع قطر وفستق حلبي وورد مجفف، من أرقى الحلويات الشامية.', en: 'Halawet el jibn — soft sweet cheese rolls with syrup, pistachios and dried rose petals, among the most delicate Levantine desserts.' },
    categoryId: 'desserts', price: 26,
    image: IMG('halawet-el-jibn'),
    alt: { ar: 'حلاوة الجبن', en: 'Halawet El Jibn' },
    available: true, featured: false, isPopular: false,
  },

  // ——— المشروبات (6) ———
  {
    id: 'drk-001', slug: 'mint-lemonade',
    name: { ar: 'ليمون بالنعنع', en: 'Mint Lemonade' },
    description: { ar: 'ليمون بالنعنع من ليمون طازج ونعنع وثلج، مشروب منعش يوازن الأطباق الرئيسية الغنية.', en: 'Mint lemonade of fresh lemon, mint and ice — a refreshing drink that balances rich main dishes.' },
    categoryId: 'drinks', price: 12,
    image: IMG('mint-lemonade'),
    alt: { ar: 'كوب ليمون بالنعنع', en: 'Mint lemonade glass' },
    available: true, featured: true, isPopular: true,
  },
  {
    id: 'drk-002', slug: 'arabic-coffee',
    name: { ar: 'قهوة عربية', en: 'Arabic Coffee' },
    description: { ar: 'قهوة عربية بالهيل تُقدّم مع تمر، على الطريقة التقليدية التي تليق بختام المائدة.', en: 'Arabic coffee with cardamom, served with dates in the traditional way that befits the end of the table.' },
    categoryId: 'drinks', price: 10,
    image: IMG('arabic-coffee'),
    alt: { ar: 'فنجان قهوة عربية', en: 'Arabic coffee cup' },
    available: true, featured: false, isPopular: false,
  },
  {
    id: 'drk-003', slug: 'mint-tea',
    name: { ar: 'شاي بالنعنع', en: 'Mint Tea' },
    description: { ar: 'شاي أسود بالنعنع الطازج يُقدّم ساخنًا، رفيق بسيط ومحبب للحلويات العربية.', en: 'Black tea with fresh mint, served hot — a simple, beloved companion to Arabic desserts.' },
    categoryId: 'drinks', price: 8,
    image: IMG('mint-tea'),
    alt: { ar: 'كوب شاي بالنعنع', en: 'Mint tea glass' },
    available: true, featured: false, isPopular: false,
  },
  {
    id: 'drk-004', slug: 'orange-juice',
    name: { ar: 'عصير برتقال طازج', en: 'Fresh Orange Juice' },
    description: { ar: 'عصير برتقال معصور طازجًا بطعم طبيعي منعش، يرافق المقبلات والأطباق الرئيسية.', en: 'Freshly squeezed orange juice with a naturally refreshing taste, pairing well with appetizers and mains.' },
    categoryId: 'drinks', price: 14,
    image: IMG('orange-juice'),
    alt: { ar: 'كوب عصير برتقال', en: 'Orange juice glass' },
    available: true, featured: true, isPopular: false,
  },
  {
    id: 'drk-005', slug: 'ayran',
    name: { ar: 'عيران', en: 'Ayran' },
    description: { ar: 'عيران بارد من لبن مخفوق مع نعنع، مشروب مهدئ ومنعش إلى جانب المشويات والأطباق الرئيسية.', en: 'Cold ayran of churned yogurt with mint, a soothing and refreshing drink beside grills and mains.' },
    categoryId: 'drinks', price: 9,
    image: IMG('ayran'),
    alt: { ar: 'كوب عيران', en: 'Ayran glass' },
    available: true, featured: false, isPopular: false,
  },
  {
    id: 'drk-006', slug: 'hibiscus',
    name: { ar: 'كركديه', en: 'Hibiscus Tea' },
    description: { ar: 'كركديه بلونه الأحمر الغني، يُقدّم باردًا أو ساخنًا حسب مزاجك.', en: 'Hibiscus with its deep red color, served cold or hot just as you like it.' },
    categoryId: 'drinks', price: 10,
    image: IMG('hibiscus'),
    alt: { ar: 'كوب كركديه', en: 'Hibiscus tea glass' },
    available: true, featured: false, isPopular: false,
  },
];

export function getProductBySlug(slug) { return products.find((p) => p.slug === slug); }
export function getProductById(id) { return products.find((p) => p.id === id); }
export function getProductsByCategory(categoryId) {
  if (!categoryId || categoryId === 'all') return products;
  return products.filter((p) => p.categoryId === categoryId);
}
// الخيارات نوعان: size (اختيار واحد) وextra (اختيار متعدد)
export function getSizeOptions(product) {
  return product.options?.filter((o) => o.type === 'size') ?? [];
}
export function getExtraOptions(product) {
  return product.options?.filter((o) => o.type === 'extra') ?? [];
}
export function getDefaultSizeOption(product) { return getSizeOptions(product)[0] ?? null; }
export function getOptionById(product, optionId) {
  if (!optionId) return null;
  return product.options?.find((o) => o.id === optionId) ?? null;
}
export function getPriceWithOptions(product, sizeOptionId, extraOptionIds = []) {
  const sizeDelta = getOptionById(product, sizeOptionId)?.priceDelta ?? 0;
  const extrasDelta = (extraOptionIds ?? [])
    .reduce((sum, id) => sum + (getOptionById(product, id)?.priceDelta ?? 0), 0);
  return product.price + sizeDelta + extrasDelta;
}
// srcSet لصور المنتج بعروض متدرجة
export function productImageSrcSet(product, widths = [400, 800, 1200]) {
  return widths
    .map((w) => `/images/products/${product.slug}-${w}.webp ${w}w`)
    .join(', ');
}
export function productImageUrl(product, width = 800) {
  return `/images/products/${product.slug}-${width}.webp`;
}