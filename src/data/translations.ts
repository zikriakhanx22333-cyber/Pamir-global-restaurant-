import { Language } from '../types';

export interface Translations {
  brandName: string;
  shortName: string;
  tagline: string;
  nav: {
    home: string;
    about: string;
    menu: string;
    offers: string;
    gallery: string;
    reservations: string;
    contact: string;
    qrMenu: string;
    language: string;
  };
  hero: {
    tagline: string;
    title: string;
    subtitle: string;
    cuisineList: string;
    btnMenu: string;
    btnReserve: string;
    btnWhatsapp: string;
    btnCall: string;
    badgeAuthentic: string;
    openingHours: string;
  };
  about: {
    subtitle: string;
    title: string;
    paragraph1: string;
    paragraph2: string;
    feature1Title: string;
    feature1Desc: string;
    feature2Title: string;
    feature2Desc: string;
    feature3Title: string;
    feature3Desc: string;
    statYears: string;
    statDishes: string;
    statGuests: string;
  };
  menu: {
    subtitle: string;
    title: string;
    all: string;
    afghan: string;
    mandi: string;
    bbq: string;
    beverages: string;
    desserts: string;
    starters: string;
    sar: string;
    orderNow: string;
    bestseller: string;
    chefSpecial: string;
    viewQrMenu: string;
    downloadPdf: string;
    searchPlaceholder: string;
  };
  offers: {
    subtitle: string;
    title: string;
    endsIn: string;
    hours: string;
    mins: string;
    secs: string;
    claimOffer: string;
  };
  gallery: {
    subtitle: string;
    title: string;
    all: string;
    interior: string;
    food: string;
    bbq: string;
    tea: string;
    desserts: string;
  };
  reservation: {
    subtitle: string;
    title: string;
    desc: string;
    fieldName: string;
    fieldPhone: string;
    fieldEmail: string;
    fieldGuests: string;
    fieldDate: string;
    fieldTime: string;
    fieldSeating: string;
    seatingMain: string;
    seatingMajlis: string;
    seatingTerrace: string;
    fieldNotes: string;
    btnSubmit: string;
    successMessage: string;
    bookingRef: string;
  };
  contact: {
    subtitle: string;
    title: string;
    addressTitle: string;
    addressText: string;
    phoneTitle: string;
    emailTitle: string;
    hoursTitle: string;
    hoursWeekday: string;
    hoursWeekend: string;
    btnGetDirections: string;
    btnWhatsappOrder: string;
    btnCallUs: string;
    reviewsTitle: string;
    ratingScore: string;
  };
  cart: {
    title: string;
    empty: string;
    total: string;
    orderType: string;
    dineIn: string;
    delivery: string;
    pickup: string;
    sendWhatsapp: string;
    addMore: string;
  };
  footer: {
    desc: string;
    quickLinks: string;
    contactInfo: string;
    hours: string;
    newsletterTitle: string;
    newsletterDesc: string;
    newsletterBtn: string;
    copyright: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    brandName: 'PAMIR Global Restaurant',
    shortName: 'PGR',
    tagline: 'Where Tradition Meets Luxury',
    nav: {
      home: 'Home',
      about: 'About',
      menu: 'Menu',
      offers: 'Special Offers',
      gallery: 'Gallery',
      reservations: 'Reservations',
      contact: 'Contact',
      qrMenu: 'QR Menu',
      language: 'Language',
    },
    hero: {
      tagline: 'Where Tradition Meets Luxury',
      title: 'PAMIR GLOBAL RESTAURANT',
      subtitle: 'Authentic Afghan • Pakistani • Arabic Cuisine in Jeddah',
      cuisineList: 'Kabuli Polaw • Lamb Mandi • Chicken Madghot • Shawaya • Seekh Kebabs',
      btnMenu: 'Explore Menu',
      btnReserve: 'Reserve Table',
      btnWhatsapp: 'WhatsApp Order',
      btnCall: 'Call Now',
      badgeAuthentic: '5-Star Royal Dining Experience',
      openingHours: 'Open Daily: 12:00 PM – 01:00 AM',
    },
    about: {
      subtitle: 'Royal Heritage & Gastronomy',
      title: 'Where Asian Mountains Meet Arabian Hospitality',
      paragraph1:
        'PAMIR Global Restaurant brings together authentic Afghan, Pakistani, and Arabic flavours with premium royal hospitality. Every single dish is prepared using fresh premium ingredients, traditional slow-cooking woodcraft, and luxury presentation.',
      paragraph2:
        'Nestled in the vibrant heart of Jeddah, Saudi Arabia, PGR offers a grandeur ambiance that reflects the rich Silk Road heritage, featuring royal private majlis dining, live charcoal grill pits, and timeless oriental warmth.',
      feature1Title: 'Traditional Underground Pit Cooking',
      feature1Desc: 'Authentic Mandi & Madghot slow-cooked underground with aromatic acacia wood embers.',
      feature2Title: 'Authentic Mountain Spices',
      feature2Desc: 'Handpicked saffron, green cardamom, and sumac imported directly from Pamir valleys.',
      feature3Title: 'VIP Family Majlis',
      feature3Desc: 'Private luxury dining quarters with traditional royal carpets & personalized butler service.',
      statYears: 'Years of Excellence',
      statDishes: 'Signature Dishes',
      statGuests: 'Satisfied Royal Guests',
    },
    menu: {
      subtitle: 'Culinary Masterpieces',
      title: 'Our Exquisite Royal Menu',
      all: 'All Dishes',
      afghan: 'Afghan Specialties',
      mandi: 'Mandi & Madghot',
      bbq: 'Royal Charcoal BBQ',
      beverages: 'Authentic Teas & Drinks',
      desserts: 'Royal Desserts',
      starters: 'Starters & Salads',
      sar: 'SAR',
      orderNow: 'Order via WhatsApp',
      bestseller: 'Chef Bestseller',
      chefSpecial: 'Royal Special',
      viewQrMenu: 'View Interactive QR Menu',
      downloadPdf: 'Download Full PDF Menu',
      searchPlaceholder: 'Search Kabuli Polaw, Mandi, Seekh Kebab...',
    },
    offers: {
      subtitle: 'Exclusive Dining Packages',
      title: 'Special Royal Offers',
      endsIn: 'Limited Time Offer Ends In:',
      hours: 'Hours',
      mins: 'Mins',
      secs: 'Secs',
      claimOffer: 'Claim Offer via WhatsApp',
    },
    gallery: {
      subtitle: 'Visual Ambiance',
      title: 'A Glimpse of PGR Luxury',
      all: 'All Photos',
      interior: 'Royal Interior',
      food: 'Culinary Art',
      bbq: 'Live BBQ Pit',
      tea: 'Traditional Tea',
      desserts: 'Sweet Delights',
    },
    reservation: {
      subtitle: 'Reserve Your Experience',
      title: 'Book A Royal Table',
      desc: 'Ensure your table or private family majlis is reserved at PGR Jeddah for an unforgettable dining memory.',
      fieldName: 'Full Name',
      fieldPhone: 'Phone Number (WhatsApp)',
      fieldEmail: 'Email Address',
      fieldGuests: 'Number of Guests',
      fieldDate: 'Reservation Date',
      fieldTime: 'Preferred Time',
      fieldSeating: 'Seating Preference',
      seatingMain: 'Main Royal Dining Hall',
      seatingMajlis: 'Private VIP Family Majlis',
      seatingTerrace: 'Outdoor Luxury Terrace',
      fieldNotes: 'Special Requests (Anniversary, High Chair, Birthday...)',
      btnSubmit: 'Confirm Royal Booking',
      successMessage: 'Your table has been provisionally reserved! We sent details to your WhatsApp.',
      bookingRef: 'Booking Reference:',
    },
    contact: {
      subtitle: 'Location & Contact',
      title: 'Visit Us in Jeddah',
      addressTitle: 'Restaurant Location',
      addressText: 'Prince Sultan Road, Al-Rawdah District, Jeddah 23431, Saudi Arabia',
      phoneTitle: 'Direct Reservations & Inquiries',
      emailTitle: 'Email Support',
      hoursTitle: 'Opening Hours',
      hoursWeekday: 'Saturday – Thursday: 12:00 PM – 01:00 AM',
      hoursWeekend: 'Friday: 01:00 PM – 01:30 AM',
      btnGetDirections: 'Open Google Maps',
      btnWhatsappOrder: 'Order on WhatsApp',
      btnCallUs: 'Call +966 50 123 4567',
      reviewsTitle: 'Guest Ratings & Reviews',
      ratingScore: '4.9 Out of 5 Stars (2,450+ Google Reviews)',
    },
    cart: {
      title: 'Your WhatsApp Order',
      empty: 'Your dining cart is empty. Explore our menu to add royal dishes!',
      total: 'Total Amount',
      orderType: 'Order Type',
      dineIn: 'Dine-In Advance Order',
      delivery: 'Jeddah Home Delivery',
      pickup: 'Takeaway Pickup',
      sendWhatsapp: 'Send Order directly to WhatsApp',
      addMore: 'Add More Dishes',
    },
    footer: {
      desc: 'PAMIR Global Restaurant (PGR) is Jeddah’s premier ultra-luxury dining establishment, uniting authentic Afghan, Pakistani, and Arabic culinary traditions in a royal palace ambiance.',
      quickLinks: 'Quick Navigation',
      contactInfo: 'Contact & Location',
      hours: 'Working Hours',
      newsletterTitle: 'VIP Royal Club',
      newsletterDesc: 'Subscribe for exclusive tasting invitations and seasonal chef offers.',
      newsletterBtn: 'Subscribe',
      copyright: '© PAMIR Global Restaurant (PGR). All Rights Reserved. Built for Luxury Dining in Jeddah.',
    },
  },
  ar: {
    brandName: 'مطعم بامير العالمي',
    shortName: 'PGR',
    tagline: 'حيث تلتقي الأصالة بالفخامة الملكية',
    nav: {
      home: 'الرئيسية',
      about: 'عن المطعم',
      menu: 'قائمة الطعام',
      offers: 'العروض الخاصة',
      gallery: 'معرض الصور',
      reservations: 'الحجوزات',
      contact: 'اتصل بنا',
      qrMenu: 'قائمة QR',
      language: 'اللغة',
    },
    hero: {
      tagline: 'حيث تلتقي الأصالة بالفخامة الملكية',
      title: 'مطعم بامير العالمي',
      subtitle: 'أرقى مأكولات المطبخ الأفغاني والباكستاني والعربي في جدة',
      cuisineList: 'كابولي بولو • مندي ضأن • مدغوط • شواية • سيخ كباب ملبي',
      btnMenu: 'استكشف القائمة',
      btnReserve: 'حجز طاولة',
      btnWhatsapp: 'طلب عبر الواتساب',
      btnCall: 'اتصل الآن',
      badgeAuthentic: 'تجربة طعام ملكية ٥ نجوم',
      openingHours: 'يومياً: ١٢:٠٠ ظهراً – ٠١:٠٠ صباحاً',
    },
    about: {
      subtitle: 'التراث والضيافة الملكية',
      title: 'حيث تلتقي جبال آسيا بضيافة الكرم العربي',
      paragraph1:
        'يقدم مطعم بامير العالمي (PGR) أشهى وأعرق أطباق المطبخ الأفغاني والباكستاني والعربي بأسلوب ضيافة ملكي فاخر. يتم تحضير كل طبق باستخدام أجود المكونات الطازجة، وتوابل جبال بامير النادرة، والطرق التقليدية في الحفر والأفرام.',
      paragraph2:
        'في قلب عروس البحر الأحمر (جدة)، نوفر أجواء فارهة تعكس عبق طريق الحرير مع مجالس ملكية خاصة، ومشاوي على الفحم الحي، وخدمة ضيافة رفيعة المستوى.',
      feature1Title: 'طهي الحفرة التراثي تحت الأرض',
      feature1Desc: 'أطباق المندي والمدغوط المطبوخة بطرق حفر الحطب التقليدية لأجود طعم أصيل.',
      feature2Title: 'بهارات الجبال الأصيلة',
      feature2Desc: 'زعفران وفلفل وأعشاب عطرية مستوردة خصيصاً من وديان جبال بامير.',
      feature3Title: 'مجالس عائلية ملكية خاصة',
      feature3Desc: 'أجنحة طعام خاصة للعائلات مزودة بأفخم السجاد والخدمة الشخصية الراقية.',
      statYears: 'سنوات من التميز',
      statDishes: 'طبق ملكي فاخر',
      statGuests: 'ضيف ملكي سعيد',
    },
    menu: {
      subtitle: 'روائع الطهي الملكي',
      title: 'قائمة الطعام الملكية الفاخرة',
      all: 'جميع الأطباق',
      afghan: 'الأطباق الأفغانية',
      mandi: 'المندي والمدغوط',
      bbq: 'المشاوي الملكية على الفحم',
      beverages: 'الشاي والمشروبات الملكية',
      desserts: 'الحلويات الملكية',
      starters: 'المقبلات والسلطات',
      sar: 'ر.س',
      orderNow: 'اطلب عبر الواتساب',
      bestseller: 'الأكثر طلباً',
      chefSpecial: 'توصية الشيف',
      viewQrMenu: 'عرض قائمة QR التفاعلية',
      downloadPdf: 'تحميل القائمة PDF',
      searchPlaceholder: 'ابحث عن كابولي بولو، مندي، سيخ كباب...',
    },
    offers: {
      subtitle: 'باقات وحسومات حصريّة',
      title: 'العروض الملكية الخاصة',
      endsIn: 'ينتهي العرض الخاص خلال:',
      hours: 'ساعة',
      mins: 'دقيقة',
      secs: 'ثانية',
      claimOffer: 'احصل على العرض عبر الواتساب',
    },
    gallery: {
      subtitle: 'الأجواء والفخامة',
      title: 'لمحات من فخامة بامير',
      all: 'الكل',
      interior: 'الديكور الملكي',
      food: 'فنون الطهي',
      bbq: 'ركن المشاوي',
      tea: 'الشاي التراثي',
      desserts: 'الحلويات',
    },
    reservation: {
      subtitle: 'احجز تجربتك الملكية',
      title: 'حجز طاولة ملكية',
      desc: 'احجز طاولتك أو مجلسك العائلي الخاص في مطعم بامير جدة لعيش أوقات استثنائية.',
      fieldName: 'الاسم الكامل',
      fieldPhone: 'رقم الجوال (الواتساب)',
      fieldEmail: 'البريد الإلكتروني',
      fieldGuests: 'عدد الضيوف',
      fieldDate: 'تاريخ الحجز',
      fieldTime: 'الوقت المفضل',
      fieldSeating: 'تفضيل الجلسة',
      seatingMain: 'الصالة الملكية الرئيسية',
      seatingMajlis: 'المجلس العائلي الملكي الخاص (VIP)',
      seatingTerrace: 'الجلسات الخارجية المكشوفة',
      fieldNotes: 'طلبات خاصة (عيد ميلاد، كرسى أطفال...)',
      btnSubmit: 'تأكيد الحجز الملكي',
      successMessage: 'تم تسجيل طلب حجزك بنجاح! تم إرسال تفاصيل التأكيد إلى الواتساب الخاص بك.',
      bookingRef: 'رقم المرجع:',
    },
    contact: {
      subtitle: 'الموقع والتواصل',
      title: 'تفضل بزيارتنا في جدة',
      addressTitle: 'عنوان المطعم',
      addressText: 'طريق الأمير سلطان، حي الروضة، جدة ٢٣٤٣١، المملكة العربية السعودية',
      phoneTitle: 'الحجوزات والاستفسارات',
      emailTitle: 'الدعم والتواصل',
      hoursTitle: 'أوقات العمل',
      hoursWeekday: 'السبت – الخميس: ١٢:٠٠ ظهراً – ٠١:٠٠ صباحاً',
      hoursWeekend: 'الجمعة: ٠١:٠٠ ظهراً – ٠١:٣٠ صباحاً',
      btnGetDirections: 'فتح خرائط جوجل',
      btnWhatsappOrder: 'الطلب المباشر عبر الواتساب',
      btnCallUs: 'الاتصال بالمطعم',
      reviewsTitle: 'تقييمات زوارنا الكرام',
      ratingScore: '٤٫٩ من ٥ نجوم (أكثر من ٢٤٥٠ تقييم Google)',
    },
    cart: {
      title: 'طلبك عبر الواتساب',
      empty: 'سلة الطلبات فارغة. تصفح القائمة لإضافة أشهى الأطباق الملكية!',
      total: 'الإجمالي الكلي',
      orderType: 'نوع الطلب',
      dineIn: 'طلب مسبق للتناول بالمطعم',
      delivery: 'توصيل داخل جدة',
      pickup: 'استلام من المطعم (سفري)',
      sendWhatsapp: 'إرسال الطلب مباشرة للواتساب',
      addMore: 'إضافة المزيد من الأطباق',
    },
    footer: {
      desc: 'مطعم بامير العالمي (PGR) هو الوجهة الأولى للفخامة والأصالة بجدة، يجمع بين المطبخ الأفغاني والباكستاني والعربي بأجواء ملكية ساحرة.',
      quickLinks: 'روابط سريعة',
      contactInfo: 'معلومات الاتصال',
      hours: 'أوقات العمل',
      newsletterTitle: 'النادي الملكي',
      newsletterDesc: 'اشترك للحصول على دعوات التذوق الخاصة وعروض الشيف الموسمية.',
      newsletterBtn: 'اشتراك',
      copyright: '© جميع الحقوق محفوظة لمطعم بامير العالمي (PGR) - جدة.',
    },
  },
  ur: {
    brandName: 'پامیر گلوبل ریسٹورانٹ',
    shortName: 'PGR',
    tagline: 'جہاں روایت اور شاہی فخامت ملتی ہیں',
    nav: {
      home: 'ہوم',
      about: 'ہمارے بارے میں',
      menu: 'مینو',
      offers: 'خاص آفرز',
      gallery: 'گيلری',
      reservations: 'بکنگ',
      contact: 'رابطہ',
      qrMenu: 'کیو آر مینو',
      language: 'زبان',
    },
    hero: {
      tagline: 'جہاں روایت اور شاہی فخامت ملتی ہیں',
      title: 'پامیر گلوبل ریسٹورانٹ',
      subtitle: 'جدہ میں اصلی افغانی، پاکستانی اور عربی شاہی کھانے',
      cuisineList: 'قابلی پلاؤ • مندی • مدغوط • شوایہ چکن • سیخ کباب • مکس بی بی کیو',
      btnMenu: 'مینو دیکھیں',
      btnReserve: 'ٹیبل بک کریں',
      btnWhatsapp: 'واٹس ایپ آرڈر',
      btnCall: 'کال کریں',
      badgeAuthentic: '۵ سٹار رائل ڈائننگ ایکسپیرینس',
      openingHours: 'روزانہ: ۱۲:۰۰ دوپہر سے ۰۱:۰۰ رات تک',
    },
    about: {
      subtitle: 'شاہی ثقافت اور ذائقہ',
      title: 'پامیر کے پہاڑوں سے جدہ کے ساحل تک',
      paragraph1:
        'پامیر گلوبل ریسٹورانٹ (PGR) افغانی، پاکستانی اور عربی روایتی ذائقوں کو اعلیٰ ترین شاہی مہمان نوازی کے ساتھ پیش کرتا ہے۔ ہر ڈش کو تازہ اور معیاری اجزاء، روایتی کوئلے کی آنچ اور شاہی انداز میں تیار کیا جاتا ہے۔',
      paragraph2:
        'جدہ میں واقع یہ ریسٹورانٹ شاہی مجلس، لائیو بی بی کیو، اور زبردست پرتعیش ماحول کے ساتھ آپ کا استقبال کرتا ہے۔',
      feature1Title: 'روایتی زیرِ زمین تندوری پکوان',
      feature1Desc: 'خالص مندی اور مدغوط جو خاص لکڑی کی آنچ پر زیرِ زمین تیار ہوتی ہے۔',
      feature2Title: 'پہاڑی خالص مصالحہ جات',
      feature2Desc: 'پامیر کی وادیوں سے منگوایا گیا خالص زعفران اور سبز الائچی۔',
      feature3Title: 'وی آئی پی فیملی مجلس',
      feature3Desc: 'فیملیز کے لیے پرائیویٹ شاہی مجلس ڈائننگ رومز۔',
      statYears: 'برسوں کی مہارت',
      statDishes: 'شاہی ڈشز',
      statGuests: 'مطمئن مہمان',
    },
    menu: {
      subtitle: 'شاہی مینو',
      title: 'ہمارا لذیذ شاہی مینو',
      all: 'تمام ڈشز',
      afghan: 'افغانی مینو',
      mandi: 'مندی اور مدغوط',
      bbq: 'روایتی کوئلہ بی بی کیو',
      beverages: 'چائے اور مشروبات',
      desserts: 'شاہی مٹھائیاں',
      starters: 'سٹارٹرز اور سلاد',
      sar: 'ریال',
      orderNow: 'واٹس ایپ پر آرڈر کریں',
      bestseller: 'سب سے زیادہ پسندیدہ',
      chefSpecial: 'شیف کی خاص تجویز',
      viewQrMenu: 'کیو آر مینو کھولیں',
      downloadPdf: 'پی ڈی ایف ڈاؤن لوڈ کریں',
      searchPlaceholder: 'قابلی پلاؤ، مندی، سیخ کباب تلاش کریں...',
    },
    offers: {
      subtitle: 'خاص رعایت',
      title: 'شاہی آفرز',
      endsIn: 'آفر کے ختم ہونے میں باقی وقت:',
      hours: 'گھنٹے',
      mins: 'منٹ',
      secs: 'سیکنڈ',
      claimOffer: 'واٹس ایپ سے آفر لیں',
    },
    gallery: {
      subtitle: 'خوبصورت مناظر',
      title: 'پی جی آر کی پرتعیش دنیا',
      all: 'تمام تصاویر',
      interior: 'شاہی انٹیریئر',
      food: 'لذیذ کھانے',
      bbq: 'بی بی کیو',
      tea: 'روایتی چائے',
      desserts: 'میٹھا',
    },
    reservation: {
      subtitle: 'ٹیبل بک کریں',
      title: 'شاہی ٹیبل کی بکنگ',
      desc: 'جدہ میں پامیر ریسٹورانٹ پر اپنی اور فیملی کی ٹیبل ابھی بک کریں۔',
      fieldName: 'پورا نام',
      fieldPhone: 'فون نمبر (واٹس ایپ)',
      fieldEmail: 'ای میل',
      fieldGuests: 'مہمانوں کی تعداد',
      fieldDate: 'تاریخ',
      fieldTime: 'وقت',
      fieldSeating: 'بیٹھنے کی جگہ',
      seatingMain: 'مین رائل ہال',
      seatingMajlis: 'پرائیویٹ فیملی مجلس (VIP)',
      seatingTerrace: 'اوپن ایئر ٹیرس',
      fieldNotes: 'خاص درخواست',
      btnSubmit: 'بکنگ کی تصدیق کریں',
      successMessage: 'آپ کی ٹیبل بکنگ کی درخواست موصول ہو گئی ہے! واٹس ایپ پر تفصیلات بھیج دی گئی ہیں۔',
      bookingRef: 'بکنگ ریفرنس نمبر:',
    },
    contact: {
      subtitle: 'موقع اور رابطہ',
      title: 'جدہ میں تشریف لائیں',
      addressTitle: 'پتہ',
      addressText: 'پرنس سلطان روڈ، الروضہ ڈسٹرکٹ، جدہ، سعودی عرب',
      phoneTitle: 'بکنگ اور معلومات',
      emailTitle: 'ای میل سپورٹ',
      hoursTitle: 'اوقاتِ کار',
      hoursWeekday: 'ہفتہ تا جمعرات: ۱۲:۰۰ دوپہر تا ۰۱:۰۰ رات',
      hoursWeekend: 'جمعہ: ۰۱:۰۰ دوپہر تا ۰۱:۳۰ رات',
      btnGetDirections: 'گوگل میپس پر کھولیں',
      btnWhatsappOrder: 'واٹس ایپ پر رابطہ کریں',
      btnCallUs: 'کال کریں',
      reviewsTitle: 'مہمانوں کی رائے',
      ratingScore: '۴.۹ از ۵ ستارے (۲۴۵۰ سے زائد گوگل ریویوز)',
    },
    cart: {
      title: 'آپ کا واٹس ایپ آرڈر',
      empty: 'آپ کی کارٹ خالی ہے۔ مینو سے ڈشز شامل کریں!',
      total: 'کل رقم',
      orderType: 'آرڈر کی قسم',
      dineIn: 'ریسٹورانٹ میں کھانے کا آرڈر',
      delivery: 'جدہ ہوم ڈیلیوری',
      pickup: 'خود لے جانا (ٹیک اوے)',
      sendWhatsapp: 'براہ راست واٹس ایپ پر آرڈر بھیجیں',
      addMore: 'مزید ڈشز شامل کریں',
    },
    footer: {
      desc: 'پامیر گلوبل ریسٹورانٹ جدہ میں شاہی ذائقوں اور پرتعیش ماحول کا بہترین مرکز ہے۔',
      quickLinks: 'کوئیک لنکس',
      contactInfo: 'رابطہ کی معلومات',
      hours: 'اوقاتِ کار',
      newsletterTitle: 'شاہی ممبرشپ',
      newsletterDesc: 'خاص ڈسکاؤنٹس اور آفرز کے لیے سبسکرائب کریں۔',
      newsletterBtn: 'سبسکرائب',
      copyright: '© جملہ حقوق محفوظ ہیں پامیر گلوبل ریسٹورانٹ (PGR) جدہ۔',
    },
  },
};
