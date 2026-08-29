import type { Metadata } from 'next';
import {
  ArrowLink,
  BookingCta,
  PageHero,
  SiteFrame,
} from '@/components/site-chrome';

export const metadata: Metadata = {
  title: 'Hakkımızda — NOA MARE',
  description:
    'Noa Mare’nin mimarisini, insanlarını ve Milos’tan doğan felsefesini keşfedin.',
};

export default function AboutPage() {
  return (
    <SiteFrame>
      <main>
        <PageHero
          eyebrow="Hikâyemiz · 05"
          title={
            <>
              Milos&apos;tan doğdu.
              <br />
              <em>Zamanla yaşayacak.</em>
            </>
          }
          description="Bir ailenin Ege’nin bu özel kıyısına duyduğu bağlılıktan doğan bir otel."
          image="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=2400&q=88"
          imageAlt="Berrak Akdeniz göğü altında heykelsi taş mimari"
        />
        <section className="page-intro section" data-reveal>
          <p className="eyebrow">Başlangıcımız</p>
          <h2>
            Her şey bir koya inen patika ve burada başka hiçbir şey olmaması
            gerektiği hissiyle başladı.
          </h2>
          <p>
            Vassos ailesi üç nesil boyunca Milos kıyısındaki bu sakin kıvrıma
            döndü. Burayı paylaşmaya karar verdiklerinde ilk sözleri yalındı:
            hafifçe inşa etmek, yavaş yaşamak ve ardında daha güçlü bir peyzaj
            bırakmak.
          </p>
        </section>
        <section className="origin-story section">
          <figure className="origin-story__image image-reveal" data-reveal>
            <img
              src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1800&q=86"
              alt="Noa Mare'de doğal malzemeler ve süzülen ışık"
              loading="lazy"
            />
            <figcaption>Dürüst malzemeler, sabırlı eller.</figcaption>
          </figure>
          <div className="origin-story__copy" data-reveal>
            <p className="eyebrow">Aidiyetin mimarisi</p>
            <h2>Rüzgârın, ışığın ve zaten burada olan kıvrımların çizdiği.</h2>
            <p>
              Mimar Sofia Marinou ilk çizgiyi çekmeden önce alanı bir yıl
              boyunca gözlemledi. Odalar eski taş duvarları izliyor. Çatılar
              değerli kış yağmurunu topluyor. Patikalar sakız ağaçlarının
              çevresinden kıvrılıyor.
            </p>
            <p>
              Ortaya çıkan, peyzaja yerleştirilmiş bir nesne değil; onun içinde
              keşfedilen sakin mekânlar dizisi.
            </p>
            <ArrowLink href="/gallery">Detayları Görün</ArrowLink>
          </div>
        </section>
        <section className="values section">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Önemsediğimiz değerler</p>
            <h2>
              Daha hafif bir izle
              <br />
              <em>misafirperverlik.</em>
            </h2>
          </div>
          <div className="values__grid">
            <article>
              <span>01</span>
              <h3>Bu coğrafyadan</h3>
              <p>
                Sunduğumuz, doldurduğumuz ya da bir odaya yerleştirdiğimiz her
                şeyin yüzde yetmişi Milos&apos;tan ve komşu Kiklad adalarından
                gelir.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Az ve nitelikli</h3>
              <p>
                Güneş enerjisi, yağmur suyu hasadı, yeniden doldurulabilir
                ürünler ve otelin hiçbir alanında tek kullanımlık plastik
                bulunmaması.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>El emeğiyle</h3>
              <p>
                Doğrudan ada zanaatkârlarına sipariş edilen taş, seramik,
                tekstil ve ahşap parçalar.
              </p>
            </article>
          </div>
        </section>
        <section className="team-note">
          <div data-reveal>
            <p className="eyebrow">Noa Mare&apos;nin insanları</p>
            <blockquote>
              “Buradan adayı biraz daha iyi tanıyarak ve henüz ayrılmadan
              özlemeye başlayarak dönmenizi istiyoruz.”
            </blockquote>
            <p>— Marina Vassos, Ev Sahibi ve Kurucu</p>
          </div>
        </section>
        <BookingCta />
      </main>
    </SiteFrame>
  );
}
