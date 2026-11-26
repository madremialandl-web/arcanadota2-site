/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { ModalType, Navbar } from './components/Navbar';
import { SharedModals } from './components/SharedModals';
import { PRODUCTS, PageRoute } from './data/catalog';
import { CommunityPage } from './pages/CommunityPage';
import { HomePage } from './pages/HomePage';
import { MarketplacePage } from './pages/MarketplacePage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { SupportPage } from './pages/SupportPage';

function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or sandbox errors
  }
}

function parseRouteFromHash(): { page: PageRoute; productId?: string } {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash.startsWith('marketplace')) return { page: 'marketplace' };
  if (hash.startsWith('community')) return { page: 'community' };
  if (hash.startsWith('support')) return { page: 'support' };
  if (hash.startsWith('product-details')) {
    const [, query] = hash.split('?');
    const params = new URLSearchParams(query || '');
    return {
      page: 'product-details',
      productId: params.get('id') || undefined,
    };
  }
  return { page: 'home' };
}

export default function App() {
  const initialRoute = parseRouteFromHash();

  const [currentPage, setCurrentPage] = useState<PageRoute>(initialRoute.page);
  const [selectedProductId, setSelectedProductId] = useState<string>(() => {
    if (initialRoute.productId && PRODUCTS.some((p) => p.id === initialRoute.productId)) {
      return initialRoute.productId;
    }
    return safeGet<string>('dedsec_selected_product', 'manifold-paradox');
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    safeGet<string[]>('dedsec_wishlist', ['manifold-paradox']),
  );
  const [bagIds, setBagIds] = useState<string[]>(() =>
    safeGet<string[]>('dedsec_bag', []),
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Items');
  const [heroFilter, setHeroFilter] = useState('All');
  const [rarityFilter, setRarityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    safeSet('dedsec_wishlist', wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    safeSet('dedsec_bag', bagIds);
  }, [bagIds]);

  useEffect(() => {
    safeSet('dedsec_selected_product', selectedProductId);
  }, [selectedProductId]);

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseRouteFromHash();
      setCurrentPage(parsed.page);
      if (parsed.productId && PRODUCTS.some((p) => p.id === parsed.productId)) {
        setSelectedProductId(parsed.productId);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((page: PageRoute, categoryFilter?: string) => {
    if (categoryFilter) {
      setActiveCategory(categoryFilter);
    }
    setCurrentPage(page);
    const nextHash =
      page === 'home'
        ? '#home'
        : page === 'product-details'
          ? `#product-details?id=${selectedProductId}`
          : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [selectedProductId]);

  const handleSelectProduct = useCallback((id: string) => {
    setSelectedProductId(id);
    setCurrentPage('product-details');
    const nextHash = `#product-details?id=${id}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleToggleWishlist = useCallback((id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const handleAddToBag = useCallback((id: string) => {
    setBagIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const handleRemoveFromBag = useCallback((id: string) => {
    setBagIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const handleClearBag = useCallback(() => {
    setBagIds([]);
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setActiveCategory('All Items');
    setHeroFilter('All');
    setRarityFilter('All');
    setSortBy('popular');
  }, []);

  const handleQuickSearchSubmit = useCallback((query: string) => {
    setSearchQuery(query);
    setActiveCategory('All Items');
    setHeroFilter('All');
    setRarityFilter('All');
    setCurrentPage('marketplace');
    window.location.hash = '#marketplace';
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleFocusMarketplaceSearch = useCallback(() => {
    searchInputRef.current?.focus();
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <div className="pointer-events-none fixed -top-40 -right-40 w-96 h-96 ambient-glow-red z-0" />
      <div className="pointer-events-none fixed top-1/3 -left-40 w-96 h-96 ambient-glow-purple z-0" />

      <Navbar
        currentPage={currentPage}
        wishlistCount={wishlistIds.length}
        bagCount={bagIds.length}
        onNavigate={(page) => navigate(page)}
        onOpenModal={(modal) => setActiveModal(modal)}
        onFocusMarketplaceSearch={handleFocusMarketplaceSearch}
      />

      {currentPage === 'home' && (
        <HomePage
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={handleSelectProduct}
          onNavigate={navigate}
        />
      )}

      {currentPage === 'marketplace' && (
        <MarketplacePage
          wishlistIds={wishlistIds}
          searchQuery={searchQuery}
          activeCategory={activeCategory}
          heroFilter={heroFilter}
          rarityFilter={rarityFilter}
          sortBy={sortBy}
          searchInputRef={searchInputRef}
          onSearchChange={setSearchQuery}
          onCategoryChange={setActiveCategory}
          onHeroChange={setHeroFilter}
          onRarityChange={setRarityFilter}
          onSortChange={setSortBy}
          onResetFilters={handleResetFilters}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={handleSelectProduct}
        />
      )}

      {currentPage === 'product-details' && (
        <ProductDetailsPage
          selectedProductId={selectedProductId}
          wishlistIds={wishlistIds}
          onSelectProduct={handleSelectProduct}
          onToggleWishlist={handleToggleWishlist}
          onAddToBag={handleAddToBag}
          onNavigate={(page) => navigate(page)}
        />
      )}

      {currentPage === 'community' && <CommunityPage />}

      {currentPage === 'support' && <SupportPage />}

      <Footer onNavigate={(page) => navigate(page)} />

      <SharedModals
        activeModal={activeModal}
        wishlistIds={wishlistIds}
        bagIds={bagIds}
        onClose={() => setActiveModal(null)}
        onToggleWishlist={handleToggleWishlist}
        onRemoveFromBag={handleRemoveFromBag}
        onClearBag={handleClearBag}
        onSelectProduct={handleSelectProduct}
        onSubmitSearch={handleQuickSearchSubmit}
        onNavigate={(page) => navigate(page)}
      />
    </div>
  );
}
