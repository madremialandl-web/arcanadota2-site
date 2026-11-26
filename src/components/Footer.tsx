import { PageRoute } from '../data/catalog';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

const FOOTER_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'خانه' },
  { id: 'marketplace', label: 'فروشگاه' },
  { id: 'community', label: 'انجمن' },
  { id: 'support', label: 'پشتیبانی' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-low/70 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span
            className="font-display text-title-lg tracking-wider text-on-surface"
            dir="ltr"
          >
            DEDSEC
          </span>
          <p className="font-label text-label-md text-on-surface-variant mt-1">
            فراتر از میدان نبرد. · تمامی قیمت‌ها صرفاً جهت نمایش نمونه هستند.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              className="font-label text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
