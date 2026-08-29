import type { Metadata } from 'next';
import {
  ArrowLink,
  BookingCta,
  PageHero,
  SiteFrame,
} from '@/components/site-chrome';

export const metadata: Metadata = {
  title: 'Odalar & Süitler — NOA MARE',
  description:
    'Noa Mare’nin denize açılan süitlerini, korunaklı avlularını ve özel villalarını keşfedin.',
};

const suites = [
  {
    index: '01',
    name: 'Deniz Süiti',
    detail: '2 misafir · 52 m² · Özel teras',
    copy: 'Gömülü terası, elde tamamlanan taş yüzeyleri ve ilk ışığa yönelen yatağıyla ufka açılan sakin bir sığınak.',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=86',
  },
  {
    index: '02',
    name: 'Avlu Süiti',
    detail: '2 misafir · 47 m² · Korunaklı bahçe',
    copy: 'Zeytin, kekik ve yasemin kokulu bir avlunun çevresinde, içe dönük ve serin yaşam alanları.',
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2000&q=86',
  },
  {
    index: '03',
    name: 'Noa Villa',
    detail: '4 misafir · 128 m² · Özel havuz',
    copy: 'İki yatak odası, açık havaya uzanan bir yaşam alanı ve Ege’ye karışıyormuş hissi veren özel taş havuz.',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=86',
  },
];

export default function RoomsPage() {
  return (
    <SiteFrame>
      <main>
        <PageHero
          eyebrow="Odalar & Süitler · 01"
          title={
            <>
              Yalnızca size
              <br />
              <em>ait bir alan.</em>
            </>
          }
          description="Serin taşa çıplak ayakla basmak, kapıları tuzlu havaya açmak, başka hiçbir yerde olmayı istememek. Otuz iki oda, sakin ritüeller etrafında biçimlendi."
          image="https://images.unsplash.com/photo-1600607688960-e095ff83135c?auto=format&fit=crop&w=2400&q=88"
          imageAlt="Ege’ye bakan dingin bir süit"
        />

        <section className="page-intro section" data-reveal>
          <p className="eyebrow">Denize yakın uyuyun</p>
          <h2>Her oda ışığa, gölgeye ve ufukta değişen maviye yönelir.</h2>
          <p>
            Doğal keten, volkanik taş ve yerel meşe; dokulu, ölçülü bir palet
            kurar. Hiçbir şey manzarayla yarışmaz.
          </p>
        </section>

        <section className="suite-catalog section">
          {suites.map((suite, index) => (
            <article
              className={`suite-feature${index % 2 ? ' suite-feature--reverse' : ''}`}
              key={suite.name}
            >
              <figure className="suite-feature__image image-reveal" data-reveal>
                <img
                  src={suite.image}
                  alt={`${suite.name} iç mekânı`}
                  loading="lazy"
                />
                <figcaption>{suite.index} / 03</figcaption>
              </figure>
              <div className="suite-feature__copy" data-reveal>
                <p className="eyebrow">{suite.detail}</p>
                <h2>{suite.name}</h2>
                <p>{suite.copy}</p>
                <ul>
                  <li>Her gün ada kahvaltısı</li>
                  <li>Özel açık hava duşu</li>
                  <li>Doğal Ege banyo ürünleri</li>
                  <li>Size özel ev sahibi</li>
                </ul>
                <ArrowLink href="/contact">Odayı İncele</ArrowLink>
              </div>
            </article>
          ))}
        </section>

        <section className="amenities-band section">
          <p className="eyebrow">Her konaklamada</p>
          <div className="amenities-band__grid">
            <span>Dilediğiniz yerde kahvaltı</span>
            <span>Geliş ve ayrılış transferi</span>
            <span>Günde iki kez oda servisi</span>
            <span>Özel koy erişimi</span>
            <span>Günlük hareket pratiği</span>
            <span>Size özel ada ev sahibi</span>
          </div>
        </section>
        <BookingCta />
      </main>
    </SiteFrame>
  );
}
