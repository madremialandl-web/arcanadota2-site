import { useEffect, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import {
  GALLERY_ALTERNATES,
  GALLERY_FALLBACKS,
  PRODUCTS,
  PageRoute,
} from '../data/catalog';

interface ProductDetailsPageProps {
  selectedProductId: string;
  wishlistIds: string[];
  onSelectProduct: (id: string) => void;
  onToggleWishlist: (id: string) => void;
  onAddToBag: (id: string) => void;
  onNavigate: (page: PageRoute) => void;
}

export function ProductDetailsPage({
  selectedProductId,
  wishlistIds,
  onSelectProduct,
  onToggleWishlist,
  onAddToBag,
  onNavigate,
}: ProductDetailsPageProps) {
  const current =
    PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  const [activeThumbIndex, setActiveThumbIndex] = useState(0);
  const [purchaseModalOpen, setPurchaseModalOpen] = useState(false);

  useEffect(() => {
    setActiveThumbIndex(0);
  }, [current.id]);

  useEffect(() => {
    if (!purchaseModalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPurchaseModalOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [purchaseModalOpen]);

  const gallery = [
    { src: current.image, fallback: current.fallbackImage },
    { src: GALLERY_ALTERNATES[0], fallback: GALLERY_FALLBACKS[0] },
    { src: current.image, fallback: current.fallbackImage },
    { src: GALLERY_ALTERNATES[1], fallback: GALLERY_FALLBACKS[1] },
  ];

  const activeMedia = gallery[activeThumbIndex] || gallery[0];
  const isSaved = wishlistIds.includes(current.id);

  const handleInstantBuy = () => {
    onAddToBag(current.id);
    setPurchaseModalOpen(true);
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 relative z-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <button
          type="button"
          onClick={() => onNavigate('marketplace')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded glass-panel border border-outline text-on-surface-variant hover:text-on-surface font-label text-label-lg transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
        >
          <span className="material-symbols-outlined">arrow_forward</span>
          <span>بازگشت به فروشگاه</span>
        </button>

        <div className="flex items-center gap-2 min-w-0 max-w-full">
          <span className="font-label text-label-md text-on-surface-variant shrink-0">
            بررسی آیتم:
          </span>
          <select
            value={current.id}
            onChange={(e) => onSelectProduct(e.target.value)}
            aria-label="انتخاب آیتم برای بررسی"
            className="min-w-0 max-w-full px-3 py-1.5 rounded bg-surface-container-low border border-outline text-on-surface font-body text-body-md focus:border-accent-cyan focus-visible:ring-2 focus-visible:ring-accent-cyan focus:outline-none"
          >
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.hero === 'Non-Hero' ? 'عمومی' : p.hero})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* قاب شیشه‌ای بزرگ نمایش محصول */}
      <section className="rounded-lg glass-panel border border-outline p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="relative aspect-square rounded-md overflow-hidden bg-surface-container-low border border-outline">
            <ResilientImage
              src={activeMedia.src}
              fallbackSrc={activeMedia.fallback}
              alt={current.name}
              className="w-full h-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-surface/30 via-transparent to-white/5" />
          </div>

          <div className="grid grid-cols-4 gap-3">
            {gallery.map((item, idx) => (
              <button
                key={`${current.id}-thumb-${idx}`}
                type="button"
                onClick={() => setActiveThumbIndex(idx)}
                aria-label={`${current.name} نمای ${idx + 1}`}
                className={`aspect-square rounded overflow-hidden border bg-surface-container-low transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan ${
                  idx === activeThumbIndex
                    ? 'border-accent-cyan'
                    : 'border-outline hover:border-secondary'
                }`}
              >
                <ResilientImage
                  src={item.src}
                  fallbackSrc={item.fallback}
                  alt={`${current.name} نمای ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`px-3 py-1 rounded-sm font-label text-label-md ${current.badgeClass}`}
              >
                {current.rarityFa}
              </span>
              <span className="px-3 py-1 rounded-sm bg-surface-container-low border border-outline font-label text-label-md text-on-surface-variant">
                {current.categoryFa}
              </span>
            </div>
            <h1
              className="font-display text-display-md-mobile lg:text-display-md text-on-surface"
              dir="ltr"
            >
              {current.name}
            </h1>
            <p className="font-title text-title-lg text-accent-cyan" dir="ltr">
              {current.hero === 'Non-Hero' ? 'عمومی / کلکسیونی' : current.hero}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 p-4 rounded bg-surface-container-low/80 border border-outline">
            <div>
              <span className="font-label text-label-md text-on-surface-variant">
                جایگاه تجهیزات (Slot)
              </span>
              <p className="font-title text-title-lg text-on-surface mt-0.5">
                {current.slot}
              </p>
            </div>
            <div>
              <span className="font-label text-label-md text-on-surface-variant">
                قیمت نمونه (نمایشی)
              </span>
              <p
                className="font-mono text-headline-md text-on-surface tabular-nums mt-0.5"
                dir="ltr"
              >
                ${current.price.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="font-label text-label-md text-on-surface-variant">
              توضیحات و داستان آیتم
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              {current.desc}
            </p>
          </div>

          <div className="p-4 rounded bg-surface-container-low/80 border border-outline flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">
                auto_awesome
              </span>
              <h2 className="font-label text-label-md text-on-surface">
                جلوه‌های بصری تاییدشده
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              {current.effects}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={handleInstantBuy}
              className="flex-1 min-w-44 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary/90 transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
            >
              <span className="material-symbols-outlined">bolt</span>
              <span>خرید فوری (نمایشی)</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(current.id)}
              aria-pressed={isSaved}
              className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded glass-panel border font-label text-label-lg transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan ${
                isSaved
                  ? 'border-primary bg-primary/20 text-on-primary-container'
                  : 'border-outline text-on-surface hover:border-primary/60 hover:text-on-primary-container'
              }`}
            >
              <span
                className={`material-symbols-outlined ${
                  isSaved ? 'material-symbols-filled' : ''
                }`}
                aria-hidden="true"
              >
                favorite
              </span>
              <span>
                {isSaved ? 'در لیست علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
              </span>
            </button>
          </div>

          <p className="font-label text-label-md text-on-surface-variant">
            قیمت نمایشی · هیچ پرداخت واقعی یا انتقال آیتم در استیم انجام نمی‌شود.
          </p>
        </div>
      </section>

      {/* مودال تایید خرید نمایشی */}
      {purchaseModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface/80 backdrop-blur-sm"
          onClick={() => setPurchaseModalOpen(false)}
        >
          <div
            className="rounded-md bg-surface-container-low/95 backdrop-blur-xl border border-outline text-on-surface p-6 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h2 className="font-title text-title-lg text-on-surface">
                  تایید خرید نمایشی
                </h2>
                <p className="font-label text-label-md text-accent-cyan">
                  تراکنش آزمایشی نمونه
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPurchaseModalOpen(false)}
                aria-label="بستن پنجره"
                className="w-8 h-8 rounded-full glass-panel border border-outline flex items-center justify-center text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </header>

            <div className="p-4 rounded bg-surface border border-outline mb-5 flex items-center gap-4">
              <ResilientImage
                src={current.image}
                fallbackSrc={current.fallbackImage}
                alt={current.name}
                className="w-16 h-16 rounded object-cover border border-outline"
              />
              <div>
                <p className="font-title text-title-lg text-on-surface" dir="ltr">
                  {current.name}
                </p>
                <p className="font-label text-label-md text-on-surface-variant">
                  {current.hero === 'Non-Hero' ? 'عمومی' : current.hero} ·{' '}
                  {current.rarityFa}
                </p>
                <p
                  className="font-mono text-mono-md text-accent-cyan tabular-nums mt-1"
                  dir="ltr"
                >
                  ${current.price.toFixed(2)} DEMO
                </p>
              </div>
            </div>

            <p className="font-body text-body-md text-on-surface-variant mb-6">
              این یک تاییدیه نمایشی است. هیچ مبلغی کسر نشده و هیچ مبادله‌ای در حساب استیم انجام نگردیده است.
            </p>

            <footer className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setPurchaseModalOpen(false)}
                className="px-4 py-2 rounded border border-outline text-on-surface-variant hover:text-on-surface font-label text-label-lg"
              >
                بستن
              </button>
              <button
                type="button"
                onClick={() => {
                  setPurchaseModalOpen(false);
                  onNavigate('marketplace');
                }}
                className="px-5 py-2 rounded bg-primary text-on-primary hover:bg-primary/90 font-label text-label-lg"
              >
                بازگشت به فروشگاه
              </button>
            </footer>
          </div>
        </div>
      )}
    </main>
  );
}
