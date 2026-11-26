import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';
import {
  HERO_BANNER_FALLBACK,
  HERO_BANNER_IMAGE,
  PRODUCTS,
  PageRoute,
} from '../data/catalog';

interface HomePageProps {
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (id: string) => void;
  onNavigate: (page: PageRoute, categoryFilter?: string) => void;
}

const FEATURED_COLLECTIONS = [
  {
    category: 'Arcana',
    badge: 'آرکانا',
    badgeClass: 'bg-arcana text-on-arcana',
    hoverBorder: 'hover:border-arcana/70',
    icon: 'auto_awesome',
    title: 'مجموعه آرکانا',
    desc: 'آیتم‌های تحول‌آفرین هیرو با افکت‌ها و انیمیشن‌های اختصاصی.',
  },
  {
    category: 'Immortal Items',
    badge: 'ایمورتال',
    badgeClass: 'bg-immortal text-on-immortal',
    hoverBorder: 'hover:border-immortal/70',
    icon: 'swords',
    title: 'گنجینه‌های ایمورتال',
    desc: 'سلاح‌های نمادین اینترنشنال با تغییر جلوه مهارت‌ها.',
  },
  {
    category: 'Couriers',
    badge: 'اصیل (Genuine)',
    badgeClass: 'bg-genuine text-on-genuine',
    hoverBorder: 'hover:border-genuine/70',
    icon: 'raven',
    title: 'پیک‌ها (Couriers)',
    desc: 'همراهان کمیاب و پیک‌های ویژه بتل‌پس دوتا ۲.',
  },
  {
    category: 'Hero Sets',
    badge: 'میتیکال',
    badgeClass: 'bg-mythical text-on-mythical',
    hoverBorder: 'hover:border-mythical/70',
    icon: 'shield',
    title: 'ست‌های کامل هیرو',
    desc: 'زره‌های هماهنگ و قطعات مجزای تجهیزات هر هیرو.',
  },
];

export function HomePage({
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onNavigate,
}: HomePageProps) {
  const trendingItems = PRODUCTS.slice(0, 4);
  const newArrivals = PRODUCTS.slice(4, 8);

  const scrollToCollections = () => {
    const el = document.getElementById('collections');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="flex-1 relative z-10">
      {/* بخش هیرو */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        <div className="relative rounded-lg overflow-hidden border border-outline bg-surface-container-low min-h-[480px] lg:min-h-[540px] flex items-center">
          <ResilientImage
            src={HERO_BANNER_IMAGE}
            fallbackSrc={HERO_BANNER_FALLBACK}
            alt="جنگجوی سایه الهام‌گرفته از دوتا ۲ در میدان نبرد"
            className="absolute inset-0 w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-surface via-surface/85 to-surface/20" />
          <div className="relative z-10 max-w-2xl p-8 sm:p-12 lg:p-16 flex flex-col gap-6">
            <span className="font-label text-label-md text-accent-cyan self-start">
              خزانه رسمی آیتم‌های دوتا ۲ · نسخه نمایشی
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              کلکسیون شما. میراث شما.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-xl">
              آیتم‌های افسانه‌ای دنیای دوتا ۲ را کشف کنید. مجموعه‌ای منتخب از آرکاناها، سلاح‌های ایمورتال و قطعات اصیل هیروها در فضایی مینیمال و مدرن.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('marketplace', 'All Items')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary/90 transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
              >
                <span>ورود به فروشگاه</span>
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
              <button
                type="button"
                onClick={scrollToCollections}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded glass-panel border border-outline text-on-surface font-label text-label-lg hover:border-secondary hover:bg-secondary/20 transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
              >
                <span>مشاهده مجموعه‌ها</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* مجموعه‌های منتخب */}
      <section id="collections" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-label text-label-md text-accent-cyan">
              رده‌های برگزیده
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface mt-1">
              مجموعه‌های منتخب
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('marketplace', 'All Items')}
            className="font-label text-label-lg text-on-surface-variant hover:text-on-surface flex items-center gap-1 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded"
          >
            <span>همه دسته‌ها</span>
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {FEATURED_COLLECTIONS.map((col) => (
            <button
              key={col.category}
              type="button"
              onClick={() => onNavigate('marketplace', col.category)}
              className={`text-right rounded-md glass-panel border border-outline p-6 flex flex-col justify-between gap-6 ${col.hoverBorder} hover:bg-white/[0.08] transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan`}
            >
              <div className="w-full flex items-center justify-between">
                <span className={`px-2.5 py-1 rounded-sm ${col.badgeClass} font-label text-label-md`}>
                  {col.badge}
                </span>
                <span className="material-symbols-outlined text-on-surface-variant">
                  {col.icon}
                </span>
              </div>
              <div>
                <h3 className="font-title text-title-lg text-on-surface">
                  {col.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant mt-1">
                  {col.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* آیتم‌های پرطرفدار */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-label text-label-md text-on-primary-container">
              بیشترین تقاضا
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface mt-1">
              آیتم‌های پرطرفدار
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('marketplace', 'All Items')}
            className="font-label text-label-lg text-on-surface-variant hover:text-on-surface flex items-center gap-1 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded"
          >
            <span>مشاهده همه</span>
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {trendingItems.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              isWishlisted={wishlistIds.includes(item.id)}
              onToggleWishlist={onToggleWishlist}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </section>

      {/* بنر تبلیغاتی */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="rounded-lg glass-panel border border-outline p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative overflow-hidden">
          <div className="pointer-events-none absolute -left-24 -top-24 w-72 h-72 ambient-glow-purple" />
          <div className="relative z-10 max-w-2xl">
            <span className="font-label text-label-md text-accent-cyan">
              انتخاب ویژه DEDSEC
            </span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface mt-2 text-balance">
              آیتم‌هایی را کشف کنید که اسطوره‌ها را می‌سازند.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('marketplace', 'All Items')}
            className="relative z-10 shrink-0 px-6 py-3.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary/90 transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
          >
            مشاهده کاتالوگ
          </button>
        </div>
      </section>

      {/* تازه‌واردها */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-20">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-label text-label-md text-on-secondary-container">
              تازه اضافه‌شده
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface mt-1">
              جدیدترین آیتم‌ها
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {newArrivals.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              isWishlisted={wishlistIds.includes(item.id)}
              onToggleWishlist={onToggleWishlist}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
