export type PageRoute =
  | 'home'
  | 'marketplace'
  | 'product-details'
  | 'community'
  | 'support';

export interface Product {
  id: string;
  name: string;
  hero: string;
  category: string;
  categoryFa: string;
  rarity: 'Arcana' | 'Immortal' | 'Mythical' | 'Genuine';
  rarityFa: string;
  slot: string;
  price: number;
  popularity: number;
  newest: number;
  image: string;
  fallbackImage: string;
  badgeClass: string;
  desc: string;
  effects: string;
}

export interface CategoryOption {
  id: string;
  label: string;
}

export const HERO_BANNER_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCljEQ0IkqmbkU7OnZKHL9Pt8JdlncMgfDXKAMaipuWpp4vaE0YpvP-J94zmvYgP4P32Wu1yw-plgv5GnsfIkT5pOFvZLj63Gmilm23YrrX2HGGme7QvKQUzHm5d8k1_alu_y7eoPi1plrx-DMj12zRjmrchUqVeWoPFoVGGm7MR3iwTVelvMR3myLEiQWJzqhZasDNpPp7BePiW04Y8ZWFtrX5oR2CNXapYaUoxDCVqpdXtZQdMFxA-w';

export const HERO_BANNER_FALLBACK = '/src/assets/images/hero_dota_arena_1795733452406.jpg';

export const CATEGORIES: CategoryOption[] = [
  { id: 'All Items', label: 'همه آیتم‌ها' },
  { id: 'Arcana', label: 'آرکانا' },
  { id: 'Immortal Items', label: 'آیتم‌های ایمورتال' },
  { id: 'Hero Sets', label: 'ست‌های هیرو' },
  { id: 'Individual Set Pieces', label: 'قطعات مجزای ست' },
  { id: 'Couriers', label: 'پیک‌ها' },
  { id: 'Wards', label: 'واردها' },
  { id: 'Roshan-themed Collectibles', label: 'کلکسیونی روشان' },
  { id: 'Taunts', label: 'حرکات نمایشی (Taunts)' },
  { id: 'Announcer Packs', label: 'پک‌های گزارشگر' },
  { id: 'Music Packs', label: 'پک‌های موسیقی' },
  { id: 'Terrain', label: 'نقشه و زمین' },
  { id: 'Loading Screens', label: 'صفحات بارگذاری' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'manifold-paradox',
    name: 'Manifold Paradox',
    hero: 'Phantom Assassin',
    category: 'Arcana',
    categoryFa: 'آرکانا',
    rarity: 'Arcana',
    rarityFa: 'آرکانا',
    slot: 'سلاح',
    price: 34.9,
    popularity: 99,
    newest: 8,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD1qhcPiTK_BEvAc7H-pGO5wSYQswBSdMxbs0bcS5OWwA_psb3x0w4Z_nFt4BUT_SVVDmM4dzeE8rdqC32oE9mRiFm30BzOXc_Piq-BII6aobcVtbnI1d-rex_KXLdeJMSc035FTC81bq8NYy3Zck_Pjk7as21sKlSGegmlsvw3A7e_LVDWi8FEHSABTzKmdgv3GqJb3aVD6Nlo2HQm3P9uMMlbp0ijkNZJrcRZm5WHgot3Q8i67NWTCg',
    fallbackImage: '/src/assets/images/manifold_paradox_1795733452226.jpg',
    badgeClass: 'bg-arcana text-on-arcana',
    desc: 'ساخته‌شده در معبد Veiled Oracle؛ این آرکانا سلاح تکی Phantom Assassin را به دو تیغه طیفی تبدیل می‌کند که با تکمیل قراردادها تغییر رنگ می‌دهند.',
    effects:
      'انیمیشن‌های اختصاصی دو شمشیر، افکت ضربه بحرانی Coup de Grace، نشانگر Paradox Memorial روی هیروهای حذف‌شده و ۳ استایل قابل بازشدن.',
  },
  {
    id: 'bladeform-legacy',
    name: 'Bladeform Legacy',
    hero: 'Juggernaut',
    category: 'Arcana',
    categoryFa: 'آرکانا',
    rarity: 'Arcana',
    rarityFa: 'آرکانا',
    slot: 'سر',
    price: 34.9,
    popularity: 96,
    newest: 7,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBxX5KeHd3P66zIQgEH38QyK6XNFO1m4yLFAS9ULrdKRGv2EgNpEabEsz0k5YGXWvkVupPyEKpEbJX4UETulCC6INbp_yFUYOnwdV-pH294suO-A-s6Rtqx3ML6v-SSRvsIglCW0ZrIB8dJsr0CxD-EaCWpBlK6_G6S8ULpDLdJYEyqRAqcfmMIZdIaxe40GnTYrsAMXAy4RQa5lVQd1wZjQBpml6hcWRc5FtRMLta2Qet5DcvUm2a-4_M',
    fallbackImage: '/src/assets/images/bladeform_legacy_1795733452803.jpg',
    badgeClass: 'bg-arcana text-on-arcana',
    desc: 'نقاب شکسته‌شده Yurnero روح باستانی جزیره نقاب‌ها را بیدار می‌کند و اژدهایی طیفی را در نبرد همراه او می‌سازد.',
    effects:
      'افکت‌های اختصاصی Omnislash، Blade Fury و Blade Dance، تغییر صدای هیرو، انیمیشن اژدهای روحانی و ۲ استایل (Legacy و Origins).',
  },
  {
    id: 'feast-of-abscession',
    name: 'Feast of Abscession',
    hero: 'Pudge',
    category: 'Arcana',
    categoryFa: 'آرکانا',
    rarity: 'Arcana',
    rarityFa: 'آرکانا',
    slot: 'پشت',
    price: 34.9,
    popularity: 95,
    newest: 6,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC3Wu-6WpY_lHXY7v6MCubpc0PB6L_Yin6mOniKQ06p05aE3j4prYjh4MvGHza5dnO7j4vy7lZpUy0-clGFUtTrZPGpqzGfje-yoLdAh0khC_NvAwSjFxWIzHvancef4GRYa4w8pd9REXUyyMtM7yVRZ1k7iLb6ITBPJRcFRenK6KRXknrqqPsUJ6V8SrvjmOAyXCtwyk0ti7AnlgQWPVG-K64Qj8_mfGLb496KfDUB3MNzFJf_4os5eAYu2w',
    fallbackImage: '/src/assets/images/dragonclaw_hook_1795733454014.jpg',
    badgeClass: 'bg-arcana text-on-arcana',
    desc: "زنجیرهای Ripper's Prey بدن Pudge را در بر می‌گیرند و هنگام استفاده از Dismember با انرژی سرخ می‌درخشند.",
    effects:
      'انیمیشن اختصاصی Dismember، رد زنجیر Meat Hook، شمارنده زنجیره‌های موفق و ۲ استایل قابل بازشدن.',
  },
  {
    id: 'dragonclaw-hook',
    name: 'Dragonclaw Hook',
    hero: 'Pudge',
    category: 'Immortal Items',
    categoryFa: 'آیتم‌های ایمورتال',
    rarity: 'Immortal',
    rarityFa: 'ایمورتال',
    slot: 'سلاح',
    price: 185.0,
    popularity: 98,
    newest: 5,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB4IuBKGObpgZ6R_HZKkXXb9UxL7RUgCQ5-lM2StDN0k7QSi9iIZWgKN5G4LReLAaPGMfxnKGGzngbC0xgNIZsg-u2aiTrqE3U536xONKhP997lXufMCdrPdeqA0MzDDK_FyfntlLz_IHxq6VUthgMey6QKHI5uoX7jUp7fXiCpXNMrhw6ZUKmhXRSi07e1y0m2-xaGIoPMUOFp3xMwI1ISWWaROc3vltD0mU17Ukfx741XyBnR50WV',
    fallbackImage: '/src/assets/images/dragonclaw_hook_1795733454014.jpg',
    badgeClass: 'bg-immortal text-on-immortal',
    desc: 'تراشیده‌شده از پنجه یک اژدهای سیاه؛ این قلاب ایمورتال یکی از نمادین‌ترین و کمیاب‌ترین سلاح‌های تاریخ دوتا ۲ است.',
    effects:
      'زنجیر استخوانی اختصاصی برای مهارت Meat Hook و مدل منحصربه‌فرد قلاب عاج‌مانند.',
  },
  {
    id: 'wyvern-hatchling',
    name: 'Genuine Wyvern Hatchling',
    hero: 'Non-Hero',
    category: 'Couriers',
    categoryFa: 'پیک‌ها',
    rarity: 'Genuine',
    rarityFa: 'اصیل',
    slot: 'پیک',
    price: 12.4,
    popularity: 82,
    newest: 9,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA7E18QaSp22UUfclYTvTfAgYr-ugjxgX-tYcSO3dVgxs3QiwpYzLSA08TTEYK6DACOyEPc7c8WMIqQtASOxkiMP3EJ22el9m72znYvlh1xl3OQLqTDom1CDK5ecpl4014uLgVAz6gXJ3Gsv1P-9frmYgF1jRuu1ppVuROx2ICjPvVvYo2DHNxkJIFtESZx6PYr_65vOEmXNGVSoUlfe8MK5dOYT9kk_WAb291vHeOV3tDIFaLZZ8u47Gw',
    fallbackImage: '/src/assets/images/bladeform_legacy_1795733452803.jpg',
    badgeClass: 'bg-genuine text-on-genuine',
    desc: 'یک پیک اژدهای کوچک بلورین که به دارندگان Compendium مسابقات Dota 2 Asia Championships اهدا شده است.',
    effects:
      'انیمیشن‌های اختصاصی زمینی و پروازی با ۳ استایل عنصری (استاندارد، سرخ و طلایی).',
  },
  {
    id: 'dark-artistry-cape',
    name: 'Dark Artistry Cape',
    hero: 'Invoker',
    category: 'Individual Set Pieces',
    categoryFa: 'قطعات مجزای ست',
    rarity: 'Immortal',
    rarityFa: 'ایمورتال',
    slot: 'پشت',
    price: 98.0,
    popularity: 92,
    newest: 10,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCMnu26HuUNwfRiW2c8krOGCJfb_vt5fDAjLFd_xrjuQHAMDlNfazzFgwRX7IF_pcwKFlNb2YC7L8yzrstsmRdt8AlyplBD7RxNYeXZ7t5e_wVxSX8nchQi6PRfYasdZ5WrnbTZjr8wN0iQbY7zujTv15W2mwWjkfXEkNWZOl5AYaaoAgDuL6t63loH2bWoEBfeNw5d_C2Aekjr2jrTczej2eKifCBT_CJJdBRJ-RSUya-MA04xP2LhPBbv',
    fallbackImage: '/src/assets/images/mace_of_aeons_1795733453349.jpg',
    badgeClass: 'bg-immortal text-on-immortal',
    desc: 'شنل اشرافی جادوگر اعظم Invoker با نقش‌های بنفش تیره که جلوه‌های Deafening Blast و Tornado را دگرگون می‌کند.',
    effects:
      'موج شعاعی اختصاصی Deafening Blast و گردباد ذرات کیهانی برای Tornado.',
  },
  {
    id: 'mace-of-aeons',
    name: 'Mace of Aeons',
    hero: 'Faceless Void',
    category: 'Immortal Items',
    categoryFa: 'آیتم‌های ایمورتال',
    rarity: 'Immortal',
    rarityFa: 'ایمورتال',
    slot: 'سلاح',
    price: 210.0,
    popularity: 94,
    newest: 11,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDZcrKYulWrjaPIH_IfpuyP4Wqm16UoHNdzDHF5y94HkasKVMSa8fbhijIe_ZmdkrwdF06ej7wSAOL-loSPubvcAI-SkrsAIuskd4vzAZJ0PtDyxc5X6VxZoGvNI_MKKY9kBAEDtDOKjjk7eXtgdMtqAI3S6gBRxn8wlu5ne8m8OWWff_waxMiwSegGOthf2tzP7_s7Uz12JkTW6Va5L2Pi05-G7w4tHzMUIxqN6V3V9k7SFraRMw',
    fallbackImage: '/src/assets/images/mace_of_aeons_1795733453349.jpg',
    badgeClass: 'bg-immortal text-on-immortal',
    desc: 'گرز جنگی کیهانی از فراسوی زمان خطی که فضا و زمان را در گنبد Chronosphere خم می‌کند.',
    effects:
      'افکت اعوجاج کیهانی Chronosphere و انیمیشن اختصاصی ضربه Time Lock.',
  },
  {
    id: 'golden-basher',
    name: 'Golden Basher of Mage Skulls',
    hero: 'Anti-Mage',
    category: 'Individual Set Pieces',
    categoryFa: 'قطعات مجزای ست',
    rarity: 'Immortal',
    rarityFa: 'ایمورتال',
    slot: 'سلاح دوم',
    price: 42.5,
    popularity: 88,
    newest: 12,
    image: HERO_BANNER_IMAGE,
    fallbackImage: '/src/assets/images/manifold_paradox_1795733452226.jpg',
    badgeClass: 'bg-immortal text-on-immortal',
    desc: 'تیغه‌های طلایی Anti-Mage از گنجینه اینترنشنال با افکت سوختن مانا و درخشش زرین هنگام Blink.',
    effects:
      'افکت طلایی Mana Break و انیمیشن ضربه بحرانی اختصاصی روی دشمنان کم‌مانا.',
  },
  {
    id: 'bladeform-aesthete',
    name: 'Pilgrimage of the Bladeform Aesthete',
    hero: 'Juggernaut',
    category: 'Hero Sets',
    categoryFa: 'ست‌های هیرو',
    rarity: 'Mythical',
    rarityFa: 'میتیکال',
    slot: 'ست کامل',
    price: 28.0,
    popularity: 85,
    newest: 4,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBxX5KeHd3P66zIQgEH38QyK6XNFO1m4yLFAS9ULrdKRGv2EgNpEabEsz0k5YGXWvkVupPyEKpEbJX4UETulCC6INbp_yFUYOnwdV-pH294suO-A-s6Rtqx3ML6v-SSRvsIglCW0ZrIB8dJsr0CxD-EaCWpBlK6_G6S8ULpDLdJYEyqRAqcfmMIZdIaxe40GnTYrsAMXAy4RQa5lVQd1wZjQBpml6hcWRc5FtRMLta2Qet5DcvUm2a-4_M',
    fallbackImage: '/src/assets/images/bladeform_legacy_1795733452803.jpg',
    badgeClass: 'bg-mythical text-on-mythical',
    desc: 'مجموعه کامل پوشش تشریفاتی شمشیرزن جزیره نقاب‌ها با طراحی سنتی و ترکیب هماهنگ با آرکانای Juggernaut.',
    effects:
      'مدل کامل زره، شانه، بازوبند و شمشیر با جزئیات حکاکی‌شده و آیکون‌های مهارت.',
  },
  {
    id: 'baby-roshan',
    name: 'Baby Roshan',
    hero: 'Non-Hero',
    category: 'Roshan-themed Collectibles',
    categoryFa: 'کلکسیونی روشان',
    rarity: 'Immortal',
    rarityFa: 'ایمورتال',
    slot: 'پیک کلکسیونی',
    price: 145.0,
    popularity: 90,
    newest: 3,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA7E18QaSp22UUfclYTvTfAgYr-ugjxgX-tYcSO3dVgxs3QiwpYzLSA08TTEYK6DACOyEPc7c8WMIqQtASOxkiMP3EJ22el9m72znYvlh1xl3OQLqTDom1CDK5ecpl4014uLgVAz6gXJ3Gsv1P-9frmYgF1jRuu1ppVuROx2ICjPvVvYo2DHNxkJIFtESZx6PYr_65vOEmXNGVSoUlfe8MK5dOYT9kk_WAb291vHeOV3tDIFaLZZ8u47Gw',
    fallbackImage: '/src/assets/images/dragonclaw_hook_1795733454014.jpg',
    badgeClass: 'bg-immortal text-on-immortal',
    desc: 'نسخه مینیاتوری و کمیاب ارباب گودال Aegis که بسته‌های تجهیزات را با بال‌های کوچک به میدان نبرد می‌رساند.',
    effects:
      'مدل اختصاصی Baby Roshan به همراه انیمیشن پرواز و حمل ایمورتال در نقشه.',
  },
  {
    id: 'watchful-sotdae',
    name: 'Watchful Sotdae',
    hero: 'Non-Hero',
    category: 'Wards',
    categoryFa: 'واردها',
    rarity: 'Mythical',
    rarityFa: 'میتیکال',
    slot: 'وارد',
    price: 4.8,
    popularity: 70,
    newest: 2,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCMnu26HuUNwfRiW2c8krOGCJfb_vt5fDAjLFd_xrjuQHAMDlNfazzFgwRX7IF_pcwKFlNb2YC7L8yzrstsmRdt8AlyplBD7RxNYeXZ7t5e_wVxSX8nchQi6PRfYasdZ5WrnbTZjr8wN0iQbY7zujTv15W2mwWjkfXEkNWZOl5AYaaoAgDuL6t63loH2bWoEBfeNw5d_C2Aekjr2jrTczej2eKifCBT_CJJdBRJ-RSUya-MA04xP2LhPBbv',
    fallbackImage: '/src/assets/images/mace_of_aeons_1795733453349.jpg',
    badgeClass: 'bg-mythical text-on-mythical',
    desc: 'تندیس چوبی سنتی با پرنده نگهبان برای دیدبانی نقاط کلیدی نقشه و تشخیص حضور دشمنان.',
    effects:
      'مدل اختصاصی Observer و Sentry Ward با افکت نورپردازی بنفش هنگام کاشتن.',
  },
  {
    id: 'immortal-gardens',
    name: 'Immortal Gardens',
    hero: 'Non-Hero',
    category: 'Terrain',
    categoryFa: 'نقشه و زمین',
    rarity: 'Immortal',
    rarityFa: 'ایمورتال',
    slot: 'زمین بازی',
    price: 55.0,
    popularity: 89,
    newest: 1,
    image: HERO_BANNER_IMAGE,
    fallbackImage: HERO_BANNER_FALLBACK,
    badgeClass: 'bg-immortal text-on-immortal',
    desc: 'زمین باغ‌های مرمرین اینترنشنال با ستون‌های باستانی، فواره‌های طلایی و مسیرهای سنگی منظم.',
    effects:
      'تغییر کامل پوشش گیاهی، درختان هرس‌شده، آبراه‌ها و افکت‌های محیطی کل نقشه.',
  },
];

export const GALLERY_ALTERNATES = [
  HERO_BANNER_IMAGE,
  'https://lh3.googleusercontent.com/aida/ALJJyrCMnu26HuUNwfRiW2c8krOGCJfb_vt5fDAjLFd_xrjuQHAMDlNfazzFgwRX7IF_pcwKFlNb2YC7L8yzrstsmRdt8AlyplBD7RxNYeXZ7t5e_wVxSX8nchQi6PRfYasdZ5WrnbTZjr8wN0iQbY7zujTv15W2mwWjkfXEkNWZOl5AYaaoAgDuL6t63loH2bWoEBfeNw5d_C2Aekjr2jrTczej2eKifCBT_CJJdBRJ-RSUya-MA04xP2LhPBbv',
  'https://lh3.googleusercontent.com/aida/ALJJyrDZcrKYulWrjaPIH_IfpuyP4Wqm16UoHNdzDHF5y94HkasKVMSa8fbhijIe_ZmdkrwdF06ej7wSAOL-loSPubvcAI-SkrsAIuskd4vzAZJ0PtDyxc5X6VxZoGvNI_MKKY9kBAEDtDOKjjk7eXtgdMtqAI3S6gBRxn8wlu5ne8m8OWWff_waxMiwSegGOthf2tzP7_s7Uz12JkTW6Va5L2Pi05-G7w4tHzMUIxqN6V3V9k7SFraRMw',
];

export const GALLERY_FALLBACKS = [
  HERO_BANNER_FALLBACK,
  '/src/assets/images/mace_of_aeons_1795733453349.jpg',
  '/src/assets/images/dragonclaw_hook_1795733454014.jpg',
];
