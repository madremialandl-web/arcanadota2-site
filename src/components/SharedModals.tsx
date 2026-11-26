import { FormEvent, useEffect, useState } from 'react';
import { PRODUCTS, PageRoute } from '../data/catalog';
import { ModalType } from './Navbar';
import { ResilientImage } from './ResilientImage';

interface SharedModalsProps {
  activeModal: ModalType;
  wishlistIds: string[];
  bagIds: string[];
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onRemoveFromBag: (id: string) => void;
  onClearBag: () => void;
  onSelectProduct: (id: string) => void;
  onSubmitSearch: (query: string) => void;
  onNavigate: (page: PageRoute) => void;
}

export function SharedModals({
  activeModal,
  wishlistIds,
  bagIds,
  onClose,
  onToggleWishlist,
  onRemoveFromBag,
  onClearBag,
  onSelectProduct,
  onSubmitSearch,
  onNavigate,
}: SharedModalsProps) {
  const [quickQuery, setQuickQuery] = useState('');
  const [checkoutDone, setCheckoutDone] = useState(false);

  useEffect(() => {
    if (activeModal) {
      setCheckoutDone(false);
    }
  }, [activeModal]);

  useEffect(() => {
    if (!activeModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const wishlistItems = PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  const bagItems = PRODUCTS.filter((p) => bagIds.includes(p.id));
  const bagTotal = bagItems.reduce((sum, item) => sum + item.price, 0);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitSearch(quickQuery);
    setQuickQuery('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="rounded-md bg-surface-container-low/95 backdrop-blur-xl border border-outline text-on-surface p-6 max-w-lg w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {activeModal === 'search' && (
          <>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-title text-title-lg">جستجو در خزانه DEDSEC</h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="بستن"
                className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSearchSubmit}>
              <input
                type="search"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder="جستجوی Manifold Paradox، Pudge، آرکانا..."
                autoFocus
                className="w-full px-4 py-3 rounded bg-surface border border-outline text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:border-accent-cyan focus:outline-none mb-4"
              />
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded border border-outline text-on-surface-variant font-label text-label-md hover:text-on-surface"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary/90"
                >
                  جستجو در فروشگاه
                </button>
              </div>
            </form>
          </>
        )}

        {activeModal === 'wishlist' && (
          <>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-title text-title-lg">
                علاقه‌مندی‌ها ({wishlistItems.length})
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="بستن"
                className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            {wishlistItems.length > 0 ? (
              <div className="flex flex-col gap-3 max-h-80 overflow-y-auto mb-4">
                {wishlistItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 p-3 rounded bg-surface border border-outline"
                  >
                    <div
                      onClick={() => {
                        onClose();
                        onSelectProduct(item.id);
                      }}
                      className="flex items-center gap-3 cursor-pointer"
                    >
                      <ResilientImage
                        src={item.image}
                        fallbackSrc={item.fallbackImage}
                        alt={item.name}
                        className="w-12 h-12 rounded object-cover"
                      />
                      <div>
                        <p className="font-title text-body-md text-on-surface" dir="ltr">
                          {item.name}
                        </p>
                        <p
                          className="font-mono text-mono-sm text-on-surface-variant tabular-nums"
                          dir="ltr"
                        >
                          ${item.price.toFixed(2)} DEMO
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(item.id)}
                      aria-label={`حذف ${item.name} از علاقه‌مندی‌ها`}
                      className="w-9 h-9 rounded flex items-center justify-center text-primary hover:text-error"
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-body-md text-on-surface-variant mb-4">
                لیست علاقه‌مندی‌های شما خالی است.
              </p>
            )}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded border border-outline text-on-surface-variant font-label text-label-md hover:text-on-surface"
              >
                بستن
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('marketplace');
                }}
                className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary/90"
              >
                مشاهده فروشگاه
              </button>
            </div>
          </>
        )}

        {activeModal === 'bag' && (
          <>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-title text-title-lg">
                سبد خرید ({bagItems.length})
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="بستن"
                className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {checkoutDone ? (
              <div className="p-4 rounded bg-surface border border-success/60 mb-4 flex items-start gap-3">
                <span className="material-symbols-outlined text-success">check_circle</span>
                <div>
                  <p className="font-title text-body-md text-on-surface">
                    سفارش نمایشی ثبت شد
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant mt-1">
                    این یک تراکنش آزمایشی است و هیچ مبلغی کسر نگردیده است.
                  </p>
                </div>
              </div>
            ) : bagItems.length > 0 ? (
              <>
                <div className="flex flex-col gap-3 max-h-72 overflow-y-auto mb-4">
                  {bagItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 p-3 rounded bg-surface border border-outline"
                    >
                      <div
                        onClick={() => {
                          onClose();
                          onSelectProduct(item.id);
                        }}
                        className="flex items-center gap-3 cursor-pointer"
                      >
                        <ResilientImage
                          src={item.image}
                          fallbackSrc={item.fallbackImage}
                          alt={item.name}
                          className="w-12 h-12 rounded object-cover"
                        />
                        <div>
                          <p className="font-title text-body-md text-on-surface" dir="ltr">
                            {item.name}
                          </p>
                          <p
                            className="font-mono text-mono-sm text-on-surface-variant tabular-nums"
                            dir="ltr"
                          >
                            ${item.price.toFixed(2)} DEMO
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveFromBag(item.id)}
                        aria-label={`حذف ${item.name} از سبد خرید`}
                        className="w-9 h-9 rounded flex items-center justify-center text-primary hover:text-error"
                      >
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between p-3 rounded bg-surface border border-outline mb-4">
                  <span className="font-label text-label-md text-on-surface-variant">
                    جمع کل نمایشی
                  </span>
                  <span
                    className="font-mono text-mono-md text-accent-cyan tabular-nums"
                    dir="ltr"
                  >
                    ${bagTotal.toFixed(2)} DEMO
                  </span>
                </div>
              </>
            ) : (
              <p className="text-body-md text-on-surface-variant mb-4">
                سبد خرید شما خالی است.
              </p>
            )}

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded border border-outline text-on-surface font-label text-label-md hover:border-secondary"
              >
                بستن
              </button>
              {bagItems.length > 0 && !checkoutDone && (
                <button
                  type="button"
                  onClick={() => {
                    onClearBag();
                    setCheckoutDone(true);
                  }}
                  className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary/90"
                >
                  تایید سفارش نمایشی
                </button>
              )}
            </div>
          </>
        )}

        {activeModal === 'profile' && (
          <>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-title text-title-lg">پروفایل کلکسیونر</h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="بستن"
                className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-4 rounded bg-surface border border-outline mb-4">
              <p className="font-title text-title-lg text-on-surface" dir="ltr">
                DEDSEC_VAULT_01
              </p>
              <p className="font-label text-label-md text-accent-cyan mt-1">
                نشست نمایشی کلکسیونر
              </p>
              <p className="font-body text-body-md text-on-surface-variant mt-2 tabular-nums">
                آیتم‌های ذخیره‌شده: {wishlistIds.length} · سبد خرید نمایشی: {bagIds.length}
              </p>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary/90"
              >
                تایید
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
