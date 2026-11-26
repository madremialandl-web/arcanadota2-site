import { FormEvent, useState } from 'react';

const FAQS = [
  {
    q: 'آیا قیمت‌های نمایش‌داده‌شده در DEDSEC واقعی هستند؟',
    a: 'خیر. تمامی قیمت‌ها در این نمونه اولیه صرفاً جهت نمایش هستند و هیچ پرداخت واقعی یا تراکنش استیم انجام نمی‌شود.',
    defaultOpen: true,
  },
  {
    q: 'دسته‌بندی کمیابی آیتم‌ها بر چه اساسی است؟',
    a: 'تمامی آیتم‌ها دقیقاً مطابق با رده‌بندی رسمی دوتا ۲ شامل آرکانا، ایمورتال، میتیکال و اصیل (Genuine) دسته‌بندی شده‌اند.',
    defaultOpen: false,
  },
  {
    q: 'چگونه می‌توانم مستقیماً با پشتیبانی تماس بگیرم؟',
    a: 'از دکمه میانبر تلگرام پشتیبانی استفاده کنید یا فرم درخواست پشتیبانی را در همین صفحه ارسال نمایید.',
    defaultOpen: false,
  },
];

export function SupportPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState<{
    name: string;
    subject: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedSubject = subject.trim();
    if (!trimmedName || !trimmedSubject) return;
    setSubmittedTicket({ name: trimmedName, subject: trimmedSubject });
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 relative z-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <span className="font-label text-label-md text-accent-cyan">
            مرکز راهنما
          </span>
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface mt-1">
            مرکز پشتیبانی
          </h1>
        </div>
        <div
          role="status"
          className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 rounded glass-panel border border-outline"
        >
          <span className="material-symbols-outlined text-success text-base">
            verified_user
          </span>
          <span className="font-mono text-mono-sm text-on-surface" dir="ltr">
            DEDSEC SUPPORT SYSTEM
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <section className="rounded-md glass-panel border border-outline p-6 flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">
              سوالات متداول
            </h2>
            <div className="flex flex-col gap-3">
              {FAQS.map((faq) => (
                <details
                  key={faq.q}
                  open={faq.defaultOpen}
                  className="rounded bg-surface-container-low/80 border border-outline p-4"
                >
                  <summary className="font-title text-body-lg text-on-surface cursor-pointer">
                    {faq.q}
                  </summary>
                  <p className="font-body text-body-md text-on-surface-variant mt-2">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <section className="rounded-md glass-panel border border-outline p-6 flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">
              اطلاعات تماس
            </h2>
            <div className="flex flex-col gap-2">
              <p className="font-body text-body-md text-on-surface-variant">
                شناسه اپراتور:{' '}
                <span className="font-mono text-on-surface" dir="ltr">
                  @DEDSECemo
                </span>
              </p>
              <p className="font-body text-body-md text-on-surface-variant">
                کانال رسمی:{' '}
                <span className="font-mono text-on-surface" dir="ltr">
                  @DEDSEClulz
                </span>
              </p>
            </div>
            <a
              href="https://t.me/DeezLoadApp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded glass-panel border border-outline text-on-surface font-label text-label-lg hover:border-accent-cyan hover:bg-accent-cyan/15 transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
            >
              <span className="material-symbols-outlined">send</span>
              <span>پشتیبانی تلگرام</span>
            </a>
          </section>
        </div>

        <section className="lg:col-span-7 rounded-md glass-panel border border-outline p-6 sm:p-8">
          <h2 className="font-headline text-headline-md text-on-surface mb-2">
            ارسال درخواست پشتیبانی
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mb-6">
            پیام خود را به سیستم پشتیبانی DEDSEC ارسال کنید. ثبت درخواست در این نسخه نمایشی بلافاصله تایید می‌شود.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface-variant">
                  نام
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="نام یا شناسه شما"
                  className="w-full px-4 py-3 rounded bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface-variant">
                  ایمیل
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  dir="ltr"
                  className="w-full px-4 py-3 rounded bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface-variant">
                موضوع
              </span>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="پیگیری آیتم، DMCA یا بازخورد فنی"
                className="w-full px-4 py-3 rounded bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface-variant">
                پیام
              </span>
              <textarea
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="جزئیات درخواست خود را بنویسید..."
                className="w-full px-4 py-3 rounded bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan focus:outline-none"
              />
            </label>

            <div className="flex items-center justify-end pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary/90 transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
              >
                <span className="material-symbols-outlined">send</span>
                <span>ارسال درخواست پشتیبانی</span>
              </button>
            </div>
          </form>

          {submittedTicket && (
            <div className="mt-6 p-5 rounded bg-surface-container-low border border-success/60 flex items-start gap-4">
              <span className="material-symbols-outlined text-success">
                check_circle
              </span>
              <div>
                <h3 className="font-title text-title-lg text-on-surface">
                  درخواست ثبت شد (تاییدیه نمایشی)
                </h3>
                <p className="font-body text-body-md text-on-surface-variant mt-1">
                  سپاسگزاریم، {submittedTicket.name}. تیکت نمایشی شما («
                  {submittedTicket.subject}») با موفقیت در سیستم پشتیبانی DEDSEC ثبت شد.
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
