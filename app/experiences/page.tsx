import type { Metadata } from 'next';
import {
  ArrowLink,
  BookingCta,
  PageHero,
  SiteFrame,
} from '@/components/site-chrome';

export const metadata: Metadata = {
  title: 'Deneyimler — NOA MARE',
  description:
    'Özel plajlar, yelken, beden ve dinginlik pratikleri ile yerel keşifler; tamamı sizin ritminize göre şekillenir.',
};

const moments = [
  {
    number: '01',
    title: 'Saklı koy',
    label: 'Özel Plaj',
    text: 'İlk ışıkta taş patikadan kıyıya inin. Havlular, soğuk su ve kahvaltınız ılgınların altında sizi bekleyecek; sabahın kalanı yalnızca size ait.',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=86',
  },
  {
    number: '02',
    title: 'Maviye doğru',
    label: 'Özel Tekne Turları',
    text: 'Restore edilmiş ahşap teknemizle Kleftiko’nun beyaz kayalıklarına, deniz mağaralarına ve güvertede hazırlanan bir öğle yemeğine doğru yola çıkın.',
    image:
      'https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=2000&q=86',
  },
  {
    number: '03',
    title: 'Ritme dönüş',
    label: 'Beden & Dinginlik',
    text: 'Gün doğumunda yavaş hareket, açık havada tuz peelingi ve adadan elle toplanan yabani otlarla hazırlanan bakımlar.',
    image:
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2000&q=86',
  },
  {
    number: '04',
    title: 'Taşa işlenen hikâyeler',
    label: 'Yerel Keşifler',
    text: 'Bir arkeologla kadim patikalarda yürüyün, bir seramik ustasının atölyesinde kahve için ya da sokaklar altın rengine dönerken Plaka’ya varın.',
    image:
      'https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=2000&q=86',
  },
];

export default function ExperiencesPage() {
  return (
    <SiteFrame>
      <main>
        <PageHero
          eyebrow="Deneyimler · 02"
          title={
            <>
              Sizi çağıranı
              <br />
              <em>izleyin.</em>
            </>
          }
          description="Saatlere bağlı kalmadan. Sabit rotalar olmadan. Milos’u daha yakından tanımanın özenle seçilmiş yolları."
          image="https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=2400&q=88"
          imageAlt="Sakin bir Akdeniz kıyısında güneşli koy"
        />
        <section className="page-intro section" data-reveal>
          <p className="eyebrow">Yavaşça açılan bir ada</p>
          <h2>Plansız uyanın. Biz günü dinler, size göre şekillendiririz.</h2>
          <p>
            Her deneyim özel ve kişisel. Bir saat kalın ya da tek bir anın bütün
            güne dönüşmesine izin verin.
          </p>
        </section>
        <section className="moments">
          {moments.map((moment) => (
            <article className="moment" key={moment.number}>
              <figure className="moment__image">
                <img src={moment.image} alt={moment.label} loading="lazy" />
              </figure>
              <div className="moment__copy" data-reveal>
                <span className="moment__number">{moment.number}</span>
                <p className="eyebrow">{moment.label}</p>
                <h2>{moment.title}</h2>
                <p>{moment.text}</p>
                <ArrowLink href="/contact">Bu Deneyimi Planlayın</ArrowLink>
              </div>
            </article>
          ))}
        </section>
        <section className="private-note section" data-reveal>
          <p className="eyebrow">Size göre</p>
          <blockquote>
            “Bir adadaki en güzel günler, çoğu zaman hiç planlamadıklarınızdır.”
          </blockquote>
          <p>
            Sizi neyin çektiğini ev sahibinizle paylaşın; gastronomi, tarih,
            deniz ya da dinginlik. Gerisini bize bırakın.
          </p>
        </section>
        <BookingCta />
      </main>
    </SiteFrame>
  );
}
