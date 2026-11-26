const COMMUNITY_CARDS = [
  {
    kicker: 'کانال تلگرام',
    title: 'کانال ما',
    handle: '@DEDSEClulz',
    description:
      'اطلاعیه‌های رسمی، معرفی آیتم‌های جدید آرکانا و ایمورتال و به‌روزرسانی‌های خزانه DEDSEC.',
    cta: 'عضویت در کانال',
    href: 'https://t.me/DEDSEClulz',
    iconBg: 'bg-secondary/20 border-secondary/40 text-accent-cyan',
    kickerColor: 'text-accent-cyan',
    cardHover: 'hover:border-secondary/70',
    btnClass:
      'bg-primary text-on-primary hover:bg-primary/90',
    monoSize: 'text-mono-md',
  },
  {
    kicker: 'ارتباط مستقیم و DMCA',
    title: 'تماس با ما / DMCA',
    handle: '@DEDSECemo',
    description:
      'ارتباط مستقیم با اپراتور جهت پیگیری درخواست‌های اداری، همکاری و گزارش‌های DMCA.',
    cta: 'تماس با ما',
    href: 'https://t.me/DEDSECemo',
    iconBg: 'bg-primary/20 border-primary/40 text-on-primary-container',
    kickerColor: 'text-on-primary-container',
    cardHover: 'hover:border-primary/70',
    btnClass:
      'glass-panel border border-outline text-on-surface hover:border-primary hover:bg-primary/20',
    monoSize: 'text-mono-md',
  },
  {
    kicker: 'پایگاه انجمن',
    title: 'تلگرام',
    handle: 'https://t.me/DeezLoadApp',
    description:
      'دسترسی به پورتال اصلی تلگرام برای دنبال‌کردن آخرین اخبار و گفتگوهای کلکسیونرهای دوتا ۲.',
    cta: 'باز کردن تلگرام',
    href: 'https://t.me/DeezLoadApp',
    iconBg: 'bg-accent-cyan/15 border-accent-cyan/40 text-accent-cyan',
    kickerColor: 'text-accent-cyan',
    cardHover: 'hover:border-accent-cyan/70',
    btnClass:
      'glass-panel border border-outline text-on-surface hover:border-accent-cyan hover:bg-accent-cyan/15',
    monoSize: 'text-mono-sm break-all',
  },
];

export function CommunityPage() {
  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 relative z-10">
      <div className="max-w-2xl mb-12">
        <span className="font-label text-label-md text-accent-cyan">
          شبکه تلگرام
        </span>
        <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface mt-1">
          انجمن
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant mt-3 text-pretty">
          برای دریافت اطلاعیه‌های آیتم‌های منتخب دوتا ۲، ارتباط مستقیم و پیوستن به کانال‌های رسمی با شبکه DEDSEC در ارتباط باشید.
        </p>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {COMMUNITY_CARDS.map((card) => (
          <article
            key={card.handle}
            className={`h-full rounded-md glass-panel border border-outline p-8 flex flex-col justify-between gap-8 ${card.cardHover} transition-colors duration-state-change`}
          >
            <div className="flex flex-col gap-4">
              <div
                className={`w-12 h-12 rounded-md border flex items-center justify-center ${card.iconBg}`}
              >
                <span className="material-symbols-outlined">send</span>
              </div>
              <div>
                <span className={`font-label text-label-md ${card.kickerColor}`}>
                  {card.kicker}
                </span>
                <h2 className="font-headline text-headline-md text-on-surface mt-1">
                  {card.title}
                </h2>
                <p
                  className={`font-mono ${card.monoSize} text-on-surface mt-2`}
                  dir="ltr"
                >
                  {card.handle}
                </p>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                {card.description}
              </p>
            </div>
            <a
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded font-label text-label-lg transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan ${card.btnClass}`}
            >
              <span className="material-symbols-outlined">send</span>
              <span>{card.cta}</span>
            </a>
          </article>
        ))}
      </section>
    </main>
  );
}
