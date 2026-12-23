// src/i18n/translations.js
// جميع نصوص الموقع — مصدر واحد للترجمة
// ملاحظة صدق: «لُقمة» نسخة عرض Frontend تجريبية، لا مطعم حقيقي؛
// لا وعود توصيل أو دفع أو دعم أو عروض حقيقية في أي نص هنا.

export const translations = {
  ar: {
    // Brand
    brandName: 'لُقمة',
    brandNameEn: 'LOQMA',

    // بيانات التواصل في src/config/site.js (إعداد مركزي واحد، قيم تجريبية)

    // Navbar
    navHome: 'الرئيسية',
    navMenu: 'قائمة الطعام',
    navCart: 'السلة',
    navAbout: 'من نحن',
    navContact: 'تواصل',
    navFaq: 'الأسئلة الشائعة',
    cartAriaLabel: 'سلة الطلب',
    switchLanguage: 'English',
    switchTheme: 'الوضع الداكن',
    toggleTheme: 'تبديل الوضع',
    wishlistTitle: 'الأطباق المفضلة',

    // Common
    addToCart: 'أضف إلى السلة',
    viewDetails: 'عرض التفاصيل',
    continueShopping: 'تابع تصفّح القائمة',
    backToCart: 'العودة إلى السلة',
    backToMenu: 'العودة إلى قائمة الطعام',
    confirmOrder: 'تأكيد الطلب التجريبي',
    delete: 'حذف',
    removeItem: 'حذف الصنف',
    clearCart: 'إفراغ السلة',
    price: 'السعر',
    quantity: 'الكمية',
    total: 'الإجمالي',
    subtotal: 'المجموع الفرعي',
    loading: 'جارٍ التحميل...',
    error: 'حدث خطأ',
    currency: '₪',
    close: 'إغلاق',

    // Home — Hero
    heroEyebrow: 'مطعم عربي • أطباق شامية وفلسطينية',
    heroTitle: 'مسخّن ومنسف ومقلوبة… على مائدة واحدة',
    heroSubtitle: 'تصفّح قائمة طعام عربية فيها المقبلات الشامية والأطباق الرئيسية والحلويات، وجرّب طلب الطعام أونلاين في تجربة عرض تفاعلية بأسعار وخيارات واضحة.',
    heroCta: 'تصفّح قائمة الطعام',
    heroSecondary: 'تعرّف على لُقمة',

    // Home — Sections
    featuredTitle: 'أطباق مميزة من قائمتنا',
    featuredSubtitle: 'اختيارات مختارة بعناية من المطبخ الشامي والفلسطيني',
    popularTitle: 'أطباق تستحق أن تبدأ بها',
    popularSubtitle: 'من الحمص بالطحينة إلى الكنافة النابلسية، بداية شهية لأي مائدة',
    viewAllMenu: 'عرض قائمة الطعام كاملة',
    categoriesTitle: 'تصفّح حسب التصنيف',
    categoriesSubtitle: 'مقبلات وسلطات، أطباق رئيسية، حلويات عربية ومشروبات',
    promoTitle: 'جرّب كود الخصم التجريبي',
    promoSubtitle: 'استخدم LOQMA10 لخصم 10% داخل تجربة الطلب التجريبية',
    galleryTitle: 'أطباق من قائمتنا',
    gallerySubtitle: 'لمحة شهية عن أطباق المطبخ العربي في لُقمة',
    testimonialsTitle: 'أجواء حول المائدة',
    testimonialsSubtitle: 'نكهات عربية تجمع العائلة والأصدقاء حول طبق واحد',
    whyTitle: 'لماذا لُقمة؟',
    why1Title: 'نكهات شامية وفلسطينية',
    why1Text: 'مسخّن بالسمّاق، منسف بالجميد، مقلوبة وكنافة نابلسية في قائمة واحدة.',
    why2Title: 'أسعار وخيارات واضحة',
    why2Text: 'سعر كل طبق وخياراته ظاهرة قبل الإضافة إلى السلة، بلا مفاجآت عند المراجعة.',
    why3Title: 'تجربة طلب سهلة',
    why3Text: 'ابحث في القائمة، اختر الحجم والإضافات، وراجع طلبك التجريبي خطوة بخطوة.',

    // TrustBar — نقاط قوة التجربة الرقمية، لا وعود خدمة حقيقية
    trustDelivery: 'تجربة طلب تجريبية',
    trustDeliveryDesc: 'من القائمة إلى التأكيد',
    trustSecure: 'أسعار واضحة',
    trustSecureDesc: 'قبل تأكيد الطلب',
    trustFresh: 'أطباق عربية أصيلة',
    trustFreshDesc: 'شامية وفلسطينية',
    trustSupport: 'بحث وتصفية سريعة',
    trustSupportDesc: 'اعثر على طبقك بسهولة',

    // HowItWorks
    hiwTitle: 'كيف تجرّب الطلب في لُقمة؟',
    hiwSubtitle: 'ثلاث خطوات بسيطة داخل تجربة العرض التفاعلية',
    hiw1Title: 'اختر طبقك',
    hiw1Desc: 'تصفّح قائمة الطعام أو ابحث عن طبقك المفضل',
    hiw2Title: 'أضف إلى السلة',
    hiw2Desc: 'اختر الحجم والإضافات وعدّل الكميات كما تشاء',
    hiw3Title: 'راجع وأكّد',
    hiw3Desc: 'راجع الأسعار والخصم التجريبي ثم أكّد الطلب التجريبي',

    // Newsletter — نموذج تجريبي لا يرسل شيئًا
    newsletterTitle: 'تابع جديد القائمة',
    newsletterSubtitle: 'نموذج تجريبي ضمن نسخة العرض، لن يُرسل بريدك إلى أي جهة',
    newsletterPlaceholder: 'بريدك الإلكتروني',
    newsletterBtn: 'اشترك',
    newsletterSuccess: 'شكرًا لاهتمامك! هذا نموذج تجريبي لم يُرسل إلى أي جهة',
    newsletterInvalidEmail: 'البريد الإلكتروني غير صحيح',

    // About
    aboutTitle: 'قصة لُقمة',
    aboutSubtitle: 'من نكهات المطبخ الشامي والفلسطيني إلى تجربة طلب رقمية معاصرة',
    aboutStoryTitle: 'من نحن',
    aboutStoryText: 'لُقمة مشروع عرض Frontend لمطعم عربي، وُلد من حب الأطباق التي تجمعنا حول المائدة: مسخّن يفوح بالسمّاق، منسف بالجميد، مقلوبة تُقلب على صينية العائلة، وكنافة نابلسية تختم الحكاية. جمعنا هذه النكهات الشامية والفلسطينية في قائمة طعام منظمة، وقدّمناها بتجربة رقمية سهلة تتيح تصفّح الأطباق، اختيار الخيارات، وتجربة طلب الطعام أونلاين خطوة بخطوة. هذه نسخة عرض تجريبية، لا مطعم حقيقي، وبيانات التواصل فيها تجريبية.',
    aboutStatDishes: 'طبقًا في القائمة',
    aboutStatCategories: 'تصنيفات',
    aboutStatFresh: 'أطباق عربية',
    aboutStatYear: 'نسخة العرض',
    aboutTeamTitle: 'من يقف خلف التجربة',

    // Contact — البيانات المعروضة تجريبية من src/config/site.js
    contactTitle: 'تواصل معنا',
    contactSubtitle: 'بيانات التواصل المعروضة تجريبية ضمن نسخة العرض، والنموذج لا يرسل رسائل حقيقية',
    contactAddress: 'العنوان (تجريبي)',
    contactPhone: 'الهاتف (تجريبي)',
    contactEmail: 'البريد الإلكتروني (تجريبي)',
    contactHours: 'ساعات العمل (تجريبية)',
    contactFormName: 'اسمك',
    contactFormEmail: 'بريدك الإلكتروني',
    contactFormMessage: 'رسالتك',
    contactFormSend: 'إرسال الرسالة',
    contactNameRequired: 'الاسم مطلوب',
    contactEmailRequired: 'البريد مطلوب',
    contactEmailInvalid: 'البريد غير صحيح',
    contactMessageRequired: 'الرسالة مطلوبة',
    contactSuccess: 'شكرًا لك! هذه نسخة عرض تجريبية، لم تُرسل رسالتك إلى جهة حقيقية',

    // FAQ — إجابات صادقة عن طبيعة نسخة العرض
    faqTitle: 'الأسئلة الشائعة',
    faqSubtitle: 'كل ما تريد معرفته عن قائمة لُقمة وتجربة الطلب التجريبية',
    faq1Q: 'كيف أجرّب طلب الطعام أونلاين في لُقمة؟',
    faq1A: 'تصفّح قائمة الطعام، أضف الأطباق إلى السلة مع اختيار الحجم والإضافات، ثم انتقل إلى صفحة مراجعة الطلب وأدخل اسمك ورقم هاتفك لإتمام التجربة والحصول على رقم مرجعي تجريبي.',
    faq2Q: 'هل لُقمة مطعم حقيقي؟ وهل يصلني الطعام؟',
    faq2A: 'لا، لُقمة نسخة عرض Frontend تجريبية لعرض تجربة طلب الطعام أونلاين، ولا يوجد مطعم أو توصيل حقيقي. رسوم التوصيل الظاهرة في المراجعة أرقام تجريبية لتوضيح طريقة حساب الإجمالي فقط.',
    faq3Q: 'ما الأطباق الموجودة في قائمة الطعام؟',
    faq3A: 'تضم القائمة مقبلات وسلطات شامية مثل الحمص بالطحينة والتبولة والفتوش، وأطباقًا رئيسية فلسطينية وشامية مثل المسخّن والمنسف والمقلوبة والشيش طاووق، وحلويات عربية مثل الكنافة النابلسية والبقلاوة، إضافة إلى مشروبات مثل الليمون بالنعنع والقهوة العربية.',
    faq4Q: 'هل يمكنني تعديل طلبي قبل التأكيد؟',
    faq4A: 'نعم، من صفحة السلة يمكنك تعديل الكميات أو حذف الأطباق أو إفراغ السلة بالكامل قبل تأكيد الطلب التجريبي، وستتحدث الأسعار فورًا.',
    faq5Q: 'هل أدفع مبلغًا حقيقيًا عند إتمام الطلب؟',
    faq5A: 'لا، لا يوجد دفع حقيقي في نسخة العرض ولا تُطلب بيانات بطاقة. التأكيد تجريبي بالكامل، وكود LOQMA10 يمنح خصم 10% تجريبيًا داخل التجربة فقط.',
    faq6Q: 'هل توجد خيارات نباتية في القائمة؟',
    faq6A: 'نعم، من الأطباق النباتية في القائمة: الحمص بالطحينة، المتبل، التبولة، الفلافل، ورق العنب والفتوش. راجع وصف كل طبق لمعرفة مكوّناته قبل إضافته إلى السلة.',
    faq7Q: 'كيف أتواصل مع فريق لُقمة؟',
    faq7A: 'بيانات التواصل المعروضة في صفحة التواصل تجريبية ضمن نسخة العرض، ونموذج التواصل لا يرسل رسائل حقيقية. عند إطلاق نسخة حقيقية ستُستبدل هذه البيانات من ملف إعدادات الموقع.',
    faq8Q: 'هل بياناتي آمنة عند تجربة الطلب؟',
    faq8A: 'لا تُرسل بياناتك إلى أي خادم في نسخة العرض؛ السلة والمفضلة وتفضيلات اللغة تُحفظ محليًا في متصفحك، وبيانات الطلب التجريبي تبقى في جلسة المتصفح لعرض صفحة التأكيد فقط.',

    // Menu
    menuTitle: 'قائمة الطعام',
    menuSubtitle: 'أطباق شامية وفلسطينية من المقبلات إلى الحلويات، ابحث عن طبقك أو تصفّح حسب التصنيف.',
    searchPlaceholder: 'ابحث عن مسخّن، كنافة، حمص...',
    searchAriaLabel: 'البحث في قائمة الطعام',
    clearSearch: 'مسح البحث',
    allCategories: 'الكل',
    noResults: 'لا توجد أطباق مطابقة',
    noResultsText: 'جرّب كلمة بحث أخرى أو اختر تصنيفًا مختلفًا من قائمة الطعام.',
    resetFilters: 'إعادة ضبط البحث',
    productsCount: (n) => `${n} ${n === 1 ? 'طبق' : 'أطباق'}`,
    showingResults: (shown, total) => `عرض ${shown} من ${total} طبق`,
    outOfStock: 'غير متوفر حاليًا',
    available: 'متوفر',
    popular: 'من اختياراتنا',
    new: 'جديد',

    // Categories
    catAppetizers: 'المقبلات والسلطات',
    catMainDishes: 'الأطباق الرئيسية',
    catDesserts: 'الحلويات العربية',
    catDrinks: 'المشروبات',

    // Product Details
    productNotFound: 'الطبق غير موجود',
    productNotFoundText: 'ربما تم حذفه من القائمة أو أن الرابط غير صحيح.',
    relatedProducts: 'أطباق مشابهة من القائمة',
    addedToCart: 'تمت الإضافة إلى السلة',
    selectQuantity: 'اختر الكمية',
    increaseQty: 'زيادة الكمية',
    decreaseQty: 'تقليل الكمية',
    selectOption: 'اختر الخيار',
    selectSize: 'اختر الحجم',
    selectExtras: 'إضافات اختيارية',
    menuAriaLabel: 'قائمة التنقل',
    // Wishlist
    addToWishlist: 'أضف إلى المفضلة',
    removeFromWishlist: 'إزالة من المفضلة',
    wishlistEmpty: 'لا توجد أطباق في المفضلة بعد',
    wishlistEmptyText: 'اضغط على القلب في أي طبق من قائمة الطعام لحفظه هنا.',
    quickView: 'معاينة سريعة',

    // Cross-sell
    crossSellTitle: 'يليق معه أيضًا',
    crossSellSubtitle: 'أطباق تكمل مائدتك',

    // Cart
    cartTitle: 'سلة الطلب',
    cartEmpty: 'سلتك فارغة',
    cartEmptyText: 'أضف بعض الأطباق من قائمة الطعام لتبدأ تجربة الطلب.',
    exploreMenu: 'استكشف قائمة الطعام',
    itemTotal: 'إجمالي الصنف',
    orderSummary: 'ملخص الطلب',
    proceedToCheckout: 'متابعة مراجعة الطلب',
    itemsCount: (n) => (n === 1 ? 'قطعة واحدة' : n === 2 ? 'قطعتان' : n <= 10 ? `${n} قطع` : `${n} قطعة`),

    // Checkout — كل الأرقام تجريبية داخل نسخة العرض
    checkoutTitle: 'مراجعة الطلب التجريبي',
    customerInfo: 'بيانات العميل (للتجربة فقط)',
    fullName: 'الاسم الكامل',
    phoneNumber: 'رقم الهاتف',
    fullNameRequired: 'الاسم الكامل مطلوب',
    phoneRequired: 'رقم الهاتف مطلوب',
    phoneInvalid: 'رقم الهاتف غير صحيح',
    orderSummaryCheckout: 'ملخص الطلب التجريبي',
    backToCartBtn: 'العودة إلى السلة',
    cartEmptyCheckout: 'لا يمكن إتمام الطلب التجريبي والسلة فارغة.',
    deliveryFee: 'رسوم توصيل تجريبية',
    deliveryFree: 'مجانًا (تجريبيًا)',
    discount: 'خصم تجريبي',
    freeDeliveryHint: (remaining) => `أضف ${remaining} لتصبح رسوم التوصيل التجريبية مجانية`,
    promoPlaceholder: 'كود الخصم التجريبي (مثال: LOQMA10)',
    promoApply: 'تطبيق',
    promoApplied: 'تم تطبيق الكود التجريبي بنجاح',
    promoInvalid: 'كود الخصم غير صحيح',
    promoAppliedLabel: (code, percent) => `تم تطبيق ${code} — خصم تجريبي ${percent}%`,
    promoRemove: 'إزالة الكود',

    // Confirmation
    confirmationTitle: 'اكتملت تجربة الطلب',
    confirmationRef: 'الرقم المرجعي التجريبي',
    confirmationTotal: 'إجمالي الطلب التجريبي',
    returnToMenu: 'العودة إلى قائمة الطعام',
    returnHome: 'الصفحة الرئيسية',

    // 404
    notFoundTitle: '404',
    notFoundSubtitle: 'الصفحة غير موجودة',
    notFoundText: 'ربما الرابط غير صحيح أو الصفحة تم نقلها. عد إلى قائمة الطعام وتابع التصفح.',
    goHome: 'العودة إلى الرئيسية',

    // Footer
    footerNewsletterTitle: 'تابع جديد القائمة',
    footerNewsletterSubtitle: 'نموذج تجريبي ضمن نسخة العرض، لن يُرسل بريدك إلى أي جهة',
    footerQuickLinks: 'روابط سريعة',
    footerCategories: 'تصنيفات القائمة',
    footerContact: 'تواصل',
    footerRights: 'جميع الحقوق محفوظة.',

    // تنبيه نسخة العرض — مفتاح جديد لمسار التصميم عند الحاجة
    demoNoticeTitle: 'نسخة عرض تجريبية',
    demoNoticeText: 'لُقمة مشروع Frontend لعرض تجربة طلب الطعام أونلاين؛ لا طلبات أو دفع أو توصيل حقيقي، وبيانات التواصل تجريبية.',

    // SEO — عناوين وأوصاف meta لكل صفحة
    metaHomeTitle: 'لُقمة | مطعم عربي — أطباق شامية وفلسطينية وقائمة طعام أونلاين',
    metaHomeDescription: 'لُقمة مطعم عربي في نسخة عرض تفاعلية: تصفّح قائمة طعام فيها مسخّن ومنسف ومقلوبة وكنافة نابلسية، وجرّب طلب الطعام أونلاين بأسعار وخيارات واضحة.',
    metaMenuTitle: 'قائمة الطعام — مسخّن ومنسف ومقلوبة وكنافة',
    metaMenuDescription: 'قائمة طعام لُقمة كاملة: مقبلات شامية، أطباق رئيسية فلسطينية وشامية، حلويات عربية ومشروبات، مع بحث وتصفية وأسعار واضحة لكل طبق.',
    metaProductDescription: (name, description) => `${name} من قائمة طعام لُقمة: ${description} اطّلع على السعر والخيارات وأضفه إلى سلة تجربة الطلب.`,
    metaAboutTitle: 'من نحن — قصة مطعم لُقمة العربي',
    metaAboutDescription: 'قصة لُقمة، مشروع عرض لمطعم عربي يجمع نكهات المطبخ الشامي والفلسطيني في قائمة طعام منظمة وتجربة طلب أونلاين سهلة.',
    metaContactTitle: 'تواصل معنا',
    metaContactDescription: 'صفحة تواصل لُقمة ضمن نسخة العرض التجريبية: بيانات تواصل تجريبية ونموذج تواصل لعرض التجربة فقط.',
    metaFaqTitle: 'الأسئلة الشائعة عن قائمة لُقمة وتجربة الطلب',
    metaFaqDescription: 'إجابات عن تجربة طلب الطعام أونلاين في لُقمة، الأطباق الشامية والفلسطينية في القائمة، الخيارات النباتية، وطبيعة نسخة العرض التجريبية.',
    metaCartTitle: 'سلة الطلب',
    metaCartDescription: 'راجع الأطباق في سلة طلبك التجريبي في لُقمة وعدّل الكميات قبل متابعة المراجعة.',
    metaCheckoutTitle: 'مراجعة الطلب التجريبي',
    metaCheckoutDescription: 'مراجعة الطلب التجريبي في لُقمة: الأسعار والخصم التجريبي ورسوم التوصيل التجريبية قبل التأكيد.',
    metaWishlistTitle: 'الأطباق المفضلة',
    metaWishlistDescription: 'أطباقك المفضلة المحفوظة من قائمة طعام لُقمة، من المقبلات الشامية إلى الحلويات العربية.',
    metaConfirmationTitle: 'اكتملت تجربة الطلب',
    metaConfirmationDescription: 'ملخص طلبك التجريبي في لُقمة مع الرقم المرجعي التجريبي.',
    metaNotFoundTitle: 'الصفحة غير موجودة (404)',
    metaNotFoundDescription: 'الصفحة التي تبحث عنها غير موجودة في لُقمة. عد إلى قائمة الطعام وتصفّح الأطباق الشامية والفلسطينية.',
    metaProductNotFoundTitle: 'الطبق غير موجود',
    metaProductNotFoundDescription: 'هذا الطبق غير موجود في قائمة طعام لُقمة. تصفّح القائمة لاكتشاف أطباق شامية وفلسطينية أخرى.',

    // Errors
    loadError: 'تعذّر تحميل البيانات.',
    tryAgain: 'حاول مرة أخرى',
  },

  en: {
    // Brand
    brandName: 'LOQMA',
    brandNameEn: 'LOQMA',

    // Contact details live in src/config/site.js (single central config, demo values)

    // Navbar
    navHome: 'Home',
    navMenu: 'Food Menu',
    navCart: 'Cart',
    navAbout: 'About',
    navContact: 'Contact',
    navFaq: 'FAQ',
    cartAriaLabel: 'Order cart',
    switchLanguage: 'العربية',
    switchTheme: 'Dark Mode',
    toggleTheme: 'Toggle theme',
    wishlistTitle: 'Favorite Dishes',

    // Common
    addToCart: 'Add to Cart',
    viewDetails: 'View Details',
    continueShopping: 'Keep Browsing the Menu',
    backToCart: 'Back to Cart',
    backToMenu: 'Back to Food Menu',
    confirmOrder: 'Confirm Demo Order',
    delete: 'Delete',
    removeItem: 'Remove item',
    clearCart: 'Clear Cart',
    price: 'Price',
    quantity: 'Quantity',
    total: 'Total',
    subtotal: 'Subtotal',
    loading: 'Loading...',
    error: 'An error occurred',
    currency: '₪',
    close: 'Close',

    // Home — Hero
    heroEyebrow: 'Arabic restaurant • Levantine & Palestinian dishes',
    heroTitle: 'Musakhan, mansaf and maqluba… on one table',
    heroSubtitle: 'Browse an Arabic food menu of Levantine appetizers, hearty mains and desserts, and try ordering food online in an interactive demo with clear prices and options.',
    heroCta: 'Browse the Food Menu',
    heroSecondary: 'Meet LOQMA',

    // Home — Sections
    featuredTitle: 'Featured Dishes from Our Menu',
    featuredSubtitle: 'Hand-picked favorites from Levantine and Palestinian kitchens',
    popularTitle: 'Dishes Worth Starting With',
    popularSubtitle: 'From hummus with tahini to Nabulsi kunafa, a delicious start to any table',
    viewAllMenu: 'View the Full Food Menu',
    categoriesTitle: 'Browse by Category',
    categoriesSubtitle: 'Appetizers and salads, main dishes, Arabic desserts and drinks',
    promoTitle: 'Try the Demo Discount Code',
    promoSubtitle: 'Use LOQMA10 for 10% off inside the demo ordering experience',
    galleryTitle: 'Dishes from Our Menu',
    gallerySubtitle: 'A tasty glimpse of the Arabic dishes at LOQMA',
    testimonialsTitle: 'Around the Table',
    testimonialsSubtitle: 'Arabic flavors that bring family and friends around one dish',
    whyTitle: 'Why LOQMA?',
    why1Title: 'Levantine & Palestinian Flavors',
    why1Text: 'Sumac musakhan, jameed mansaf, maqluba and Nabulsi kunafa on a single menu.',
    why2Title: 'Clear Prices & Options',
    why2Text: 'Every dish price and option is shown before you add it to the cart, with no surprises at review.',
    why3Title: 'Easy Ordering Experience',
    why3Text: 'Search the menu, choose size and extras, and review your demo order step by step.',

    // TrustBar — strengths of the digital experience, not real-service promises
    trustDelivery: 'Demo Ordering Experience',
    trustDeliveryDesc: 'From menu to confirmation',
    trustSecure: 'Clear Pricing',
    trustSecureDesc: 'Before you confirm',
    trustFresh: 'Authentic Arabic Dishes',
    trustFreshDesc: 'Levantine & Palestinian',
    trustSupport: 'Fast Search & Filters',
    trustSupportDesc: 'Find your dish with ease',
    menuAriaLabel: 'Navigation menu',

    // HowItWorks
    hiwTitle: 'How Does Ordering at LOQMA Work?',
    hiwSubtitle: 'Three simple steps inside the interactive demo',
    hiw1Title: 'Choose your dish',
    hiw1Desc: 'Browse the food menu or search for your favorite dish',
    hiw2Title: 'Add to cart',
    hiw2Desc: 'Pick size and extras, and adjust quantities as you like',
    hiw3Title: 'Review & confirm',
    hiw3Desc: 'Check prices and the demo discount, then confirm your demo order',

    // Newsletter — demo form, sends nothing
    newsletterTitle: 'Follow Menu Updates',
    newsletterSubtitle: 'A demo form within this showcase; your email is not sent anywhere',
    newsletterPlaceholder: 'Your email',
    newsletterBtn: 'Subscribe',
    newsletterSuccess: 'Thanks for your interest! This demo form sent nothing anywhere',
    newsletterInvalidEmail: 'Invalid email address',

    // About
    aboutTitle: 'The LOQMA Story',
    aboutSubtitle: 'From Levantine and Palestinian kitchen flavors to a modern online ordering experience',
    aboutStoryTitle: 'Who We Are',
    aboutStoryText: 'LOQMA is a front-end showcase for an Arabic restaurant, born from a love of the dishes that gather us around the table: musakhan fragrant with sumac, mansaf with jameed, maqluba flipped onto the family platter, and Nabulsi kunafa to close the story. We gathered these Levantine and Palestinian flavors into an organized food menu and presented them in an easy digital experience for browsing dishes, choosing options, and trying online food ordering step by step. This is a demo showcase, not a real restaurant, and its contact details are demo data.',
    aboutStatDishes: 'Dishes on the menu',
    aboutStatCategories: 'Categories',
    aboutStatFresh: 'Arabic dishes',
    aboutStatYear: 'Showcase edition',
    aboutTeamTitle: 'Behind the Experience',

    // Contact — displayed details are demo data from src/config/site.js
    contactTitle: 'Contact Us',
    contactSubtitle: 'The contact details shown are demo data within this showcase, and the form does not send real messages',
    contactAddress: 'Address (demo)',
    contactPhone: 'Phone (demo)',
    contactEmail: 'Email (demo)',
    contactHours: 'Working hours (demo)',
    contactFormName: 'Your Name',
    contactFormEmail: 'Your Email',
    contactFormMessage: 'Your Message',
    contactFormSend: 'Send Message',
    contactNameRequired: 'Name is required',
    contactEmailRequired: 'Email is required',
    contactEmailInvalid: 'Invalid email',
    contactMessageRequired: 'Message is required',
    contactSuccess: 'Thank you! This is a demo showcase, so your message was not sent to anyone real',

    // FAQ — honest answers about the demo showcase
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Everything about the LOQMA menu and the demo ordering experience',
    faq1Q: 'How do I try ordering food online at LOQMA?',
    faq1A: 'Browse the food menu, add dishes to the cart with your choice of size and extras, then go to the order review page and enter your name and phone number to complete the experience and get a demo reference number.',
    faq2Q: 'Is LOQMA a real restaurant? Will food be delivered to me?',
    faq2A: 'No. LOQMA is a front-end demo showcase of an online food ordering experience; there is no real restaurant or delivery. The delivery fee shown at review is a demo figure that only illustrates how the total is calculated.',
    faq3Q: 'What dishes are on the food menu?',
    faq3A: 'The menu includes Levantine appetizers and salads such as hummus with tahini, tabbouleh and fattoush; Palestinian and Levantine mains such as musakhan, mansaf, maqluba and shish tawook; Arabic desserts such as Nabulsi kunafa and baklava; and drinks such as mint lemonade and Arabic coffee.',
    faq4Q: 'Can I edit my order before confirming?',
    faq4A: 'Yes. On the cart page you can adjust quantities, remove dishes, or clear the cart entirely before confirming your demo order, and prices update instantly.',
    faq5Q: 'Do I pay real money when I complete an order?',
    faq5A: 'No. There is no real payment in this showcase and no card details are requested. Confirmation is entirely a demo, and the LOQMA10 code gives a demo 10% discount inside the experience only.',
    faq6Q: 'Are there vegetarian options on the menu?',
    faq6A: 'Yes. Vegetarian dishes on the menu include hummus with tahini, mutabbal, tabbouleh, falafel, stuffed grape leaves and fattoush. Check each dish description for its ingredients before adding it to the cart.',
    faq7Q: 'How can I contact the LOQMA team?',
    faq7A: 'The contact details on the contact page are demo data within this showcase, and the contact form does not send real messages. If a real version launches, these details will be replaced in the site config file.',
    faq8Q: 'Is my data safe while trying the order flow?',
    faq8A: 'Your data is not sent to any server in this showcase; the cart, wishlist and language preferences are stored locally in your browser, and demo order details stay in the browser session only to display the confirmation page.',

    // Menu
    menuTitle: 'Food Menu',
    menuSubtitle: 'Levantine and Palestinian dishes from appetizers to desserts — search for your dish or browse by category.',
    searchPlaceholder: 'Search musakhan, kunafa, hummus...',
    searchAriaLabel: 'Search the food menu',
    clearSearch: 'Clear search',
    allCategories: 'All',
    noResults: 'No matching dishes',
    noResultsText: 'Try another search term or choose a different menu category.',
    resetFilters: 'Reset filters',
    productsCount: (n) => `${n} ${n === 1 ? 'dish' : 'dishes'}`,
    showingResults: (shown, total) => `Showing ${shown} of ${total} dishes`,
    outOfStock: 'Currently unavailable',
    available: 'Available',
    popular: 'Our pick',
    new: 'New',

    // Categories
    catAppetizers: 'Appetizers & Salads',
    catMainDishes: 'Main Dishes',
    catDesserts: 'Arabic Desserts',
    catDrinks: 'Drinks',

    // Product Details
    productNotFound: 'Dish not found',
    productNotFoundText: 'It may have been removed from the menu or the link is incorrect.',
    relatedProducts: 'Similar Dishes from the Menu',
    addedToCart: 'Added to cart',
    selectQuantity: 'Select quantity',
    increaseQty: 'Increase quantity',
    decreaseQty: 'Decrease quantity',
    selectOption: 'Select option',
    selectSize: 'Choose size',
    selectExtras: 'Optional extras',

    // Wishlist
    addToWishlist: 'Add to Wishlist',
    removeFromWishlist: 'Remove from Wishlist',
    wishlistEmpty: 'No dishes in your wishlist yet',
    wishlistEmptyText: 'Tap the heart on any dish in the food menu to save it here.',
    quickView: 'Quick View',

    // Cross-sell
    crossSellTitle: 'Pairs Well With It',
    crossSellSubtitle: 'Dishes that complete your table',

    // Cart
    cartTitle: 'Order Cart',
    cartEmpty: 'Your cart is empty',
    cartEmptyText: 'Add some dishes from the food menu to start the ordering experience.',
    exploreMenu: 'Explore the Food Menu',
    itemTotal: 'Item total',
    orderSummary: 'Order Summary',
    proceedToCheckout: 'Continue to Order Review',
    itemsCount: (n) => `${n} ${n === 1 ? 'piece' : 'pieces'}`,

    // Checkout — every figure is a demo figure inside the showcase
    checkoutTitle: 'Demo Order Review',
    customerInfo: 'Customer Information (demo only)',
    fullName: 'Full Name',
    phoneNumber: 'Phone Number',
    fullNameRequired: 'Full name is required',
    phoneRequired: 'Phone number is required',
    phoneInvalid: 'Invalid phone number',
    orderSummaryCheckout: 'Demo Order Summary',
    backToCartBtn: 'Back to Cart',
    cartEmptyCheckout: 'You cannot complete a demo order with an empty cart.',
    deliveryFee: 'Demo delivery fee',
    deliveryFree: 'Free (demo)',
    discount: 'Demo discount',
    freeDeliveryHint: (remaining) => `Add ${remaining} to make the demo delivery fee free`,
    promoPlaceholder: 'Demo promo code (e.g. LOQMA10)',
    promoApply: 'Apply',
    promoApplied: 'Demo code applied successfully',
    promoInvalid: 'Invalid promo code',
    promoAppliedLabel: (code, percent) => `${code} applied — demo ${percent}% off`,
    promoRemove: 'Remove code',

    // Confirmation
    confirmationTitle: 'Demo Order Complete',
    confirmationRef: 'Demo reference number',
    confirmationTotal: 'Demo order total',
    returnToMenu: 'Return to Food Menu',
    returnHome: 'Home Page',

    // 404
    notFoundTitle: '404',
    notFoundSubtitle: 'Page Not Found',
    notFoundText: 'The link may be incorrect or the page has moved. Head back to the food menu and keep browsing.',
    goHome: 'Return Home',

    // Footer
    footerNewsletterTitle: 'Follow menu updates',
    footerNewsletterSubtitle: 'A demo form within this showcase; your email is not sent anywhere',
    footerQuickLinks: 'Quick Links',
    footerCategories: 'Menu Categories',
    footerContact: 'Contact',
    footerRights: 'All rights reserved.',

    // Demo notice — new key for the design track if needed
    demoNoticeTitle: 'Demo showcase',
    demoNoticeText: 'LOQMA is a front-end project showcasing an online food ordering experience; there are no real orders, payments or delivery, and contact details are demo data.',

    // SEO — per-page meta titles and descriptions
    metaHomeTitle: 'LOQMA | Arabic Restaurant — Levantine & Palestinian Dishes and Online Food Menu',
    metaHomeDescription: 'LOQMA is an Arabic restaurant in an interactive demo: browse a food menu of musakhan, mansaf, maqluba and Nabulsi kunafa, and try ordering food online with clear prices and options.',
    metaMenuTitle: 'Food Menu — Musakhan, Mansaf, Maqluba & Kunafa',
    metaMenuDescription: 'The full LOQMA food menu: Levantine appetizers, Palestinian and Levantine mains, Arabic desserts and drinks, with search, filters and a clear price for every dish.',
    metaProductDescription: (name, description) => `${name} from the LOQMA food menu: ${description} See the price and options and add it to your demo order cart.`,
    metaAboutTitle: 'About Us — The LOQMA Arabic Restaurant Story',
    metaAboutDescription: 'The story of LOQMA, a showcase project for an Arabic restaurant bringing Levantine and Palestinian flavors into an organized food menu and an easy online ordering experience.',
    metaContactTitle: 'Contact Us',
    metaContactDescription: 'The LOQMA contact page within the demo showcase: demo contact details and a contact form for demonstration only.',
    metaFaqTitle: 'FAQ about the LOQMA Menu and Ordering Experience',
    metaFaqDescription: 'Answers about ordering food online at LOQMA, the Levantine and Palestinian dishes on the menu, vegetarian options, and the nature of this demo showcase.',
    metaCartTitle: 'Order Cart',
    metaCartDescription: 'Review the dishes in your LOQMA demo order cart and adjust quantities before continuing to review.',
    metaCheckoutTitle: 'Demo Order Review',
    metaCheckoutDescription: 'Review your LOQMA demo order: prices, the demo discount and the demo delivery fee before confirming.',
    metaWishlistTitle: 'Favorite Dishes',
    metaWishlistDescription: 'Your saved favorite dishes from the LOQMA food menu, from Levantine appetizers to Arabic desserts.',
    metaConfirmationTitle: 'Demo Order Complete',
    metaConfirmationDescription: 'Your LOQMA demo order summary with its demo reference number.',
    metaNotFoundTitle: 'Page Not Found (404)',
    metaNotFoundDescription: 'The page you are looking for does not exist at LOQMA. Return to the food menu and browse Levantine and Palestinian dishes.',
    metaProductNotFoundTitle: 'Dish Not Found',
    metaProductNotFoundDescription: 'This dish is not on the LOQMA food menu. Browse the menu to discover other Levantine and Palestinian dishes.',

    // Errors
    loadError: 'Failed to load data.',
    tryAgain: 'Try again',
  },
};

export function getTranslator(lang) {
  const dict = translations[lang] || translations.ar;
  return (key, ...args) => {
    const value = dict[key];
    if (typeof value === 'function') return value(...args);
    return value ?? key;
  };
}
