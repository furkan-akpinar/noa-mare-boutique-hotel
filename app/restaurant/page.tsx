import type { Metadata } from 'next';
import {
  ArrowLink,
  BookingCta,
  PageHero,
  SiteFrame,
} from '@/components/site-chrome';

export const metadata: Metadata = {
  title: 'Almyra Restoranı — NOA MARE',
  description:
    'Şef Eleni Vassou’dan, Ege’nin mevsimlerine göre şekillenen bir mutfak.',
};

export default function RestaurantPage() {
  return (
    <SiteFrame>
      <main>
        <PageHero
          eyebrow="Almyra Restoranı · 03"
          title={
            <>
              Ege&apos;nin mevsimleri,
              <br />
              <em>tabağınızda.</em>
            </>
          }
          description="Yalın bir Ege mutfağı: teknelerin getirdikleri, bahçenin sundukları ve ateşin dönüştürdükleri."
          image="https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=2400&q=88"
          imageAlt="Mevsimlik malzemelerle hazırlanan Akdeniz tabakları"
        />
        <section className="restaurant-story section">
          <div data-reveal>
            <p className="eyebrow">Şef Eleni Vassou&apos;dan</p>
            <h2>
              Hiçbir malzeme, neye dönüşeceğine dair sabit bir fikirle gelmez.
            </h2>
          </div>
          <div data-reveal>
            <p>
              Menü her sabah limanda başlar. Balık zeytin odununda pişer.
              Domates güneşin sıcaklığını taşırken servis edilir. Kapari, incir
              ve yabani kekik komşu bahçelerden gelir.
            </p>
            <p>
              Almyra havaya ve Ege&apos;ye açık; taş, deniz ve gökyüzü arasında
              yalnızca on dört masalık bir buluşma.
            </p>
            <ArrowLink href="/contact">Masa Ayırtın</ArrowLink>
          </div>
        </section>
        <section className="food-diptych">
          <figure className="image-reveal" data-reveal>
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1500&q=86"
              alt="Renkli mevsim sebzeleri ve taze otlar"
              loading="lazy"
            />
          </figure>
          <figure className="image-reveal" data-reveal>
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1500&q=86"
              alt="Denize bakan mum ışığında restoran masası"
              loading="lazy"
            />
          </figure>
        </section>
        <section className="sample-menu section">
          <div className="sample-menu__heading" data-reveal>
            <p className="eyebrow">Bir yaz akşamı</p>
            <h2>
              Menüden
              <br />
              bir kesit.
            </h2>
            <p>
              Tabaklarımız her gün değişir. Bu, bir ağustos akşamının olası
              yorumlarından biri.
            </p>
          </div>
          <div className="sample-menu__courses" data-reveal>
            <div>
              <span>Bahçeden</span>
              <p>Ateşte kabak, koyun yoğurdu, nane yağı</p>
              <p>Güneşte olgunlaşmış domates, semizotu, kapari yaprağı</p>
            </div>
            <div>
              <span>Denizden</span>
              <p>Barbun, yabani rezene, konfit limon</p>
              <p>Ahtapot, fava, köz soğan</p>
            </div>
            <div>
              <span>Son dokunuş</span>
              <p>İncir yaprağı dondurması, kekik balı</p>
              <p>Kayısı, badem, zeytinyağı</p>
            </div>
          </div>
        </section>
        <section className="dining-hours">
          <div>
            <p className="eyebrow">Kahvaltı</p>
            <p>
              07:30 — 11:00
              <br />
              Dilediğiniz yerde
            </p>
          </div>
          <div>
            <p className="eyebrow">Akşam yemeği</p>
            <p>
              19:00 — 23:30
              <br />
              Rezervasyon önerilir
            </p>
          </div>
          <div>
            <p className="eyebrow">Özel masa</p>
            <p>
              Koyda ya da teknede
              <br />
              Talebiniz doğrultusunda
            </p>
          </div>
        </section>
        <BookingCta />
      </main>
    </SiteFrame>
  );
}
