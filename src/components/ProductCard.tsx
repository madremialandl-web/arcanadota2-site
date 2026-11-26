import { Product } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (id: string) => void;
  showSlotAndCategory?: boolean;
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onSelectProduct,
  showSlotAndCategory = false,
}: ProductCardProps) {
  const heroLabel = product.hero === 'Non-Hero' ? 'عمومی' : product.hero;

  return (
    <article className="h-full rounded-md glass-panel border border-outline overflow-hidden flex flex-col justify-between transition-transform duration-state-change hover:-translate-y-0.5 hover:border-secondary/60">
      <div>
        <div
          onClick={() => onSelectProduct(product.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectProduct(product.id);
            }
          }}
          className="relative aspect-square bg-surface-container-low overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
        >
          <ResilientImage
            src={product.image}
            fallbackSrc={product.fallbackImage}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            aria-label={`افزودن ${product.name} به علاقه‌مندی‌ها`}
            aria-pressed={isWishlisted}
            className={`absolute top-3 left-3 w-10 h-10 rounded-full bg-surface/80 backdrop-blur-md border flex items-center justify-center transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan ${
              isWishlisted
                ? 'text-primary border-primary/60'
                : 'border-outline text-on-surface-variant hover:text-primary'
            }`}
          >
            <span
              className={`material-symbols-outlined ${
                isWishlisted ? 'material-symbols-filled' : ''
              }`}
            >
              favorite
            </span>
          </button>
          <span
            className={`absolute bottom-3 right-3 px-2.5 py-1 rounded-sm ${product.badgeClass} font-label text-label-md`}
          >
            {product.rarityFa}
          </span>
        </div>

        <div className="p-4 flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface-variant">
            {showSlotAndCategory
              ? `${heroLabel} · ${product.slot}`
              : `${product.hero} · ${product.categoryFa}`}
          </span>
          <h3
            onClick={() => onSelectProduct(product.id)}
            className="font-title text-title-lg text-on-surface cursor-pointer hover:text-accent-cyan transition-colors duration-state-change"
            dir="ltr"
          >
            {product.name}
          </h3>
          {showSlotAndCategory && (
            <span className="font-label text-label-md text-on-surface-variant">
              {product.categoryFa}
            </span>
          )}
        </div>
      </div>

      <footer className="px-4 pb-4 pt-3 flex items-center justify-between gap-3 border-t border-outline-variant">
        <div className="flex flex-col">
          <span
            className="font-mono text-mono-md text-on-surface tabular-nums"
            dir="ltr"
          >
            ${product.price.toFixed(2)}
          </span>
          <span className="font-label text-label-md text-on-surface-variant">
            قیمت نمایشی
          </span>
        </div>
        <button
          type="button"
          onClick={() => onSelectProduct(product.id)}
          className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary/90 transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
        >
          مشاهده جزئیات
        </button>
      </footer>
    </article>
  );
}
