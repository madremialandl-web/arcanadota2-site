import { useState } from 'react';
import { PageRoute } from '../data/catalog';

export type ModalType = 'search' | 'wishlist' | 'bag' | 'profile' | null;

interface NavbarProps {
  currentPage: PageRoute;
  wishlistCount: number;
  bagCount: number;
  onNavigate: (page: PageRoute) => void;
  onOpenModal: (modal: Exclude<ModalType, null>) => void;
  onFocusMarketplaceSearch?: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'خانه' },
  { id: 'marketplace', label: 'فروشگاه' },
  { id: 'community', label: 'انجمن' },
  { id: 'support', label: 'پشتیبانی' },
];

export function Navbar({
  currentPage,
  wishlistCount,
  bagCount,
  onNavigate,
  onOpenModal,
  onFocusMarketplaceSearch,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isNavActive = (id: PageRoute) => {
    if (id === 'marketplace' && currentPage === 'product-details') return true;
    return currentPage === id;
  };

  const handleNavClick = (id: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  const handleSearchClick = () => {
    if (currentPage === 'marketplace' && onFocusMarketplaceSearch) {
      onFocusMarketplaceSearch();
    } else {
      onOpenModal('search');
    }
  };

  return (
    <header className="sticky top-4 z-50 px-4 sm:px-6 lg:px-8">
      <nav
        aria-label="ناوبری اصلی"
        className="max-w-7xl mx-auto rounded-md glass-panel border border-outline px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8"
      >
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 shrink-0 group text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded"
        >
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-on-primary font-display font-bold text-title-lg">
            D
          </div>
          <div className="flex flex-col">
            <span
              className="font-display text-title-lg tracking-wider text-on-surface leading-none whitespace-nowrap"
              dir="ltr"
            >
              DEDSEC
            </span>
            <span className="font-label text-label-md text-on-surface-variant hidden sm:inline whitespace-nowrap">
              فراتر از میدان نبرد.
            </span>
          </div>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded-sm ${
                  active
                    ? 'text-on-surface border-b-2 border-primary pb-0.5'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={handleSearchClick}
            aria-label="جستجو در فروشگاه"
            className="w-10 h-10 rounded-full glass-panel border border-outline flex items-center justify-center text-on-surface-variant hover:text-accent-cyan hover:border-accent-cyan/60 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
          >
            <span className="material-symbols-outlined">search</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('wishlist')}
            aria-label="علاقه‌مندی‌ها"
            className="relative w-10 h-10 rounded-full glass-panel border border-outline flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/60 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
          >
            <span className="material-symbols-outlined">favorite</span>
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -left-1 min-w-5 h-5 px-1 rounded-full bg-primary text-on-primary font-mono text-mono-sm tabular-nums flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('bag')}
            aria-label="سبد خرید"
            className="relative w-10 h-10 rounded-full glass-panel border border-outline flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:border-secondary/60 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
          >
            <span className="material-symbols-outlined">shopping_bag</span>
            {bagCount > 0 && (
              <span className="absolute -top-1 -left-1 min-w-5 h-5 px-1 rounded-full bg-secondary text-on-secondary font-mono text-mono-sm tabular-nums flex items-center justify-center">
                {bagCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('profile')}
            aria-label="پروفایل کلکسیونر"
            className="w-10 h-10 rounded-full glass-panel border border-outline flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
          >
            <span className="material-symbols-outlined">person</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="منوی موبایل"
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-10 h-10 rounded-full glass-panel border border-outline flex items-center justify-center text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
          >
            <span className="material-symbols-outlined">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden max-w-7xl mx-auto mt-2 rounded-md glass-panel border border-outline p-4 flex flex-col gap-3">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`text-right font-label text-label-lg py-1.5 transition-colors ${
                  active ? 'text-on-surface font-bold' : 'text-on-surface-variant'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
