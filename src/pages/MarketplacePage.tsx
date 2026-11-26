import { RefObject } from 'react';
import { ProductCard } from '../components/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/catalog';

interface MarketplacePageProps {
  wishlistIds: string[];
  searchQuery: string;
  activeCategory: string;
  heroFilter: string;
  rarityFilter: string;
  sortBy: string;
  searchInputRef: RefObject<HTMLInputElement | null>;
  onSearchChange: (val: string) => void;
  onCategoryChange: (cat: string) => void;
  onHeroChange: (hero: string) => void;
  onRarityChange: (rarity: string) => void;
  onSortChange: (sort: string) => void;
  onResetFilters: () => void;
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (id: string) => void;
}

export function MarketplacePage({
  wishlistIds,
  searchQuery,
  activeCategory,
  heroFilter,
  rarityFilter,
  sortBy,
  searchInputRef,
  onSearchChange,
  onCategoryChange,
  onHeroChange,
  onRarityChange,
  onSortChange,
  onResetFilters,
  onToggleWishlist,
  onSelectProduct,
}: MarketplacePageProps) {
  const q = searchQuery.trim().toLowerCase();

  const filteredProducts = PRODUCTS.filter((item) => {
    const matchCat =
      activeCategory === 'All Items' || item.category === activeCategory;
    const matchHero = heroFilter === 'All' || item.hero === heroFilter;
    const matchRarity = rarityFilter === 'All' || item.rarity === rarityFilter;
    const matchQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.hero.toLowerCase().includes(q) ||
      item.categoryFa.includes(q) ||
      item.slot.includes(q);
    return matchCat && matchHero && matchRarity && matchQuery;
  }).sort((a, b) => {
    if (sortBy === 'popular') return b.popularity - a.popularity;
    if (sortBy === 'newest') return b.newest - a.newest;
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0;
  });

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-label text-label-md text-accent-cyan">
            کاتالوگ رسمی آیتم‌های دوتا ۲
          </span>
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface mt-1">
            فروشگاه
          </h1>
        </div>
        <p className="font-label text-label-md text-on-surface-variant tabular-nums">
          نمایش {filteredProducts.length} آیتم تاییدشده
        </p>
      </div>

      {/* جستجو و فیلترها */}
      <section className="rounded-md glass-panel border border-outline p-5 mb-8 flex flex-col gap-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5 relative flex items-center">
            <span
              aria-hidden="true"
              className="material-symbols-outlined absolute right-3.5 text-on-surface-variant pointer-events-none"
            >
              search
            </span>
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="جستجوی نام آیتم، هیرو یا اسلات..."
              className="w-full pr-11 pl-4 py-2.5 rounded bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <select
              value={heroFilter}
              onChange={(e) => onHeroChange(e.target.value)}
              aria-label="فیلتر بر اساس هیرو"
              className="w-full px-3 py-2.5 rounded bg-surface-container-low border border-outline text-on-surface font-body text-body-md focus:border-accent-cyan focus-visible:ring-2 focus-visible:ring-accent-cyan focus:outline-none"
            >
              <option value="All">همه هیروها</option>
              <option value="Phantom Assassin">Phantom Assassin</option>
              <option value="Juggernaut">Juggernaut</option>
              <option value="Pudge">Pudge</option>
              <option value="Invoker">Invoker</option>
              <option value="Faceless Void">Faceless Void</option>
              <option value="Anti-Mage">Anti-Mage</option>
              <option value="Non-Hero">پیک‌ها و عمومی</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={rarityFilter}
              onChange={(e) => onRarityChange(e.target.value)}
              aria-label="فیلتر بر اساس کمیابی"
              className="w-full px-3 py-2.5 rounded bg-surface-container-low border border-outline text-on-surface font-body text-body-md focus:border-accent-cyan focus-visible:ring-2 focus-visible:ring-accent-cyan focus:outline-none"
            >
              <option value="All">همه رده‌ها</option>
              <option value="Arcana">آرکانا (Arcana)</option>
              <option value="Immortal">ایمورتال (Immortal)</option>
              <option value="Mythical">میتیکال (Mythical)</option>
              <option value="Genuine">اصیل (Genuine)</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              aria-label="مرتب‌سازی"
              className="w-full px-3 py-2.5 rounded bg-surface-container-low border border-outline text-on-surface font-body text-body-md focus:border-accent-cyan focus-visible:ring-2 focus-visible:ring-accent-cyan focus:outline-none"
            >
              <option value="popular">مرتب‌سازی: محبوبیت</option>
              <option value="newest">مرتب‌سازی: جدیدترین</option>
              <option value="price-asc">قیمت: کم به زیاد</option>
              <option value="price-desc">قیمت: زیاد به کم</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-outline-variant">
          {CATEGORIES.map((cat) => {
            const active = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                className={`px-3 py-1.5 rounded font-label text-label-md whitespace-nowrap transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-low border border-outline text-on-surface-variant hover:text-on-surface hover:border-secondary'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* شبکه ۴ ستونه محصولات */}
      <section aria-label="کاتالوگ محصولات">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {filteredProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                isWishlisted={wishlistIds.includes(item.id)}
                onToggleWishlist={onToggleWishlist}
                onSelectProduct={onSelectProduct}
                showSlotAndCategory
              />
            ))}
          </div>
        ) : (
          <div className="rounded-md glass-panel border border-outline p-12 text-center">
            <span className="material-symbols-outlined text-on-surface-variant mb-3 text-4xl">
              inventory_2
            </span>
            <h2 className="font-title text-title-lg text-on-surface">
              آیتمی با این مشخصات یافت نشد
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mt-1 mb-4">
              فیلترهای دسته‌بندی، هیرو یا کمیابی را تغییر دهید.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary/90 transition-colors"
            >
              بازنشانی فیلترها
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
