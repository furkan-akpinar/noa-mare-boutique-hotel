import { ArrowLink, SiteFrame } from '@/components/site-chrome';

export default function NotFound() {
  return (
    <SiteFrame>
      <main>
        <section className="contact-intro">
          <div data-reveal>
            <p className="eyebrow">404 · Sayfa bulunamadı</p>
            <h1>
              Aradığınız sayfa
              <br />
              <em>burada değil.</em>
            </h1>
            <p>
              Yol sizi beklenmedik bir kıyıya getirdi. Noa Mare&apos;yi
              keşfetmeye ana sayfadan devam edebilirsiniz.
            </p>
            <ArrowLink href="/" light>
              Ana Sayfaya Dön
            </ArrowLink>
          </div>
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=86"
            alt="Sessiz Ege kıyısı"
          />
        </section>
      </main>
    </SiteFrame>
  );
}
