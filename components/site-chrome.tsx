const navItems = [
  ['01', 'Ana Sayfa', '/'],
  ['02', 'Odalar & Süitler', '/rooms'],
  ['03', 'Deneyimler', '/experiences'],
  ['04', 'Restoran', '/restaurant'],
  ['05', 'Galeri', '/gallery'],
  ['06', 'Hakkımızda', '/about'],
  ['07', 'İletişim', '/contact'],
];

export function SiteHeader() {
  return (
    <>
      <header className="site-header" data-site-header>
        <button
          className="menu-trigger"
          type="button"
          aria-label="Menüyü aç"
          aria-controls="site-menu"
          aria-expanded="false"
          data-menu-open
        >
          <span />
          <span />
        </button>
        <a className="wordmark" href="/" aria-label="Noa Mare ana sayfası">
          NOA MARE
        </a>
        <a className="book-link" href="/contact">
          Konaklamanızı Planlayın <span aria-hidden="true">↗</span>
        </a>
      </header>

      <div
        className="menu-panel"
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Ana menü"
        hidden
      >
        <div className="menu-panel__top">
          <span className="wordmark">NOA MARE</span>
          <button
            type="button"
            className="menu-close"
            aria-label="Menüyü kapat"
            data-menu-close
          >
            <span />
            <span />
          </button>
        </div>
        <div className="menu-panel__body">
          <p className="eyebrow">Milos&apos;ta özel bir kaçış</p>
          <nav aria-label="Ana sayfa bağlantıları">
            {navItems.map(([number, label, href]) => (
              <a href={href} key={href}>
                <span>{number}</span>
                <strong>{label}</strong>
                <i aria-hidden="true">↗</i>
              </a>
            ))}
          </nav>
          <div className="menu-panel__aside">
            <p>
              Pollonia, Milos
              <br />
              Kiklad Adaları, Yunanistan
            </p>
            <p>
              <a href="mailto:stay@noamare.com">stay@noamare.com</a>
              <br />
              <a href="tel:+302287071240">+30 22870 71240</a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export function ArrowLink({
  href,
  children,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <a className={`arrow-link${light ? ' arrow-link--light' : ''}`} href={href}>
      <span>{children}</span>
      <i aria-hidden="true">↗</i>
    </a>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="page-hero">
      <img
        src={image}
        alt={imageAlt}
        className="page-hero__image"
        data-parallax="slow"
      />
      <div className="page-hero__veil" />
      <div className="page-hero__content">
        <p className="eyebrow" data-reveal>
          {eyebrow}
        </p>
        <h1 data-reveal>{title}</h1>
        <p className="page-hero__dek" data-reveal>
          {description}
        </p>
      </div>
      <span className="page-hero__index" aria-hidden="true">
        NOA / MARE
      </span>
    </section>
  );
}

export function BookingCta() {
  return (
    <section className="booking-cta">
      <img
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=86"
        alt="Sakin bir kıyıyla buluşan berrak Ege suları"
        loading="lazy"
      />
      <div className="booking-cta__veil" />
      <div className="booking-cta__content" data-reveal>
        <p className="eyebrow">
          Size özel bir Noa Mare deneyimi planlamak için bizimle iletişime
          geçin.
        </p>
        <h2>
          Konaklamanız
          <br />
          burada başlıyor.
        </h2>
        <ArrowLink href="/contact" light>
          Konaklamanızı Planlayın
        </ArrowLink>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <p>Adadan gelen hikâyeleri ilk siz duyun.</p>
        <form className="newsletter" data-newsletter>
          <label className="sr-only" htmlFor="newsletter-email">
            E-posta adresiniz
          </label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="E-POSTA ADRESİNİZ"
            required
          />
          <button type="submit" aria-label="Bültene abone ol">
            ↗
          </button>
        </form>
      </div>
      <div className="site-footer__grid">
        <div>
          <p className="footer-label">Konum</p>
          <p>
            Pollonia, Milos
            <br />
            Kiklad Adaları, Yunanistan
          </p>
        </div>
        <div>
          <p className="footer-label">İletişim</p>
          <p>
            <a href="mailto:stay@noamare.com">stay@noamare.com</a>
            <br />
            <a href="tel:+302287071240">+30 22870 71240</a>
          </p>
        </div>
        <div>
          <p className="footer-label">Takip Edin</p>
          <p>
            <span>Instagram</span>
            <br />
            <span>Pinterest</span>
          </p>
        </div>
        <nav aria-label="Alt menü bağlantıları">
          <a href="/rooms">Odalar & Süitler</a>
          <a href="/experiences">Deneyimler</a>
          <a href="/restaurant">Restoran</a>
          <a href="/gallery">Galeri</a>
          <a href="/about">Hakkımızda</a>
          <a href="/contact">İletişim</a>
        </nav>
      </div>
      <div className="site-footer__wordmark" aria-hidden="true">
        NOA MARE
      </div>
      <div className="site-footer__legal">
        <span>© 2026 Noa Mare. Tüm hakları saklıdır.</span>
        <span>Gizlilik · Koşullar</span>
        <span>Deniz kıyısında, ağır ağır tasarlandı</span>
      </div>
    </footer>
  );
}

export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
