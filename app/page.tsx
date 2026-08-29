import {
  ArrowLink,
  BookingCta,
  SiteFooter,
  SiteHeader,
} from '@/components/site-chrome';

const rooms = [
  {
    number: '01',
    title: 'Deniz Süiti',
    meta: '2 misafir · 52 m²',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=84',
  },
  {
    number: '02',
    title: 'Avlu Süiti',
    meta: '2 misafir · 47 m²',
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=84',
  },
  {
    number: '03',
    title: 'Noa Villa',
    meta: '4 misafir · 128 m²',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=84',
  },
];

const experiences = [
  [
    'Özel Plaj',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2200&q=84',
  ],
  [
    'Gün Batımı Yemekleri',
    'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=2200&q=84',
  ],
  [
    'Beden & Dinginlik',
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2200&q=84',
  ],
  [
    'Yelken',
    'https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=2200&q=84',
  ],
  [
    'Yerel Keşifler',
    'https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=2200&q=84',
  ],
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <img
            className="hero__image"
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=88"
            alt="Sakin denize açılan sıcak taş mimari"
            data-parallax="hero"
          />
          <div className="hero__veil" />
          <div className="hero__content">
            <p className="eyebrow" data-reveal>
              Milos, Yunanistan · 36.7434° N, 24.4265° E
            </p>
            <h1 id="hero-title" data-reveal>
              Bazı yerler yalnızca görülmez, hatırlanır.
            </h1>
            <div className="hero__footer" data-reveal>
              <p>
                Deniz, mimari ve dinginliğin bir araya geldiği özel bir kaçış.
              </p>
              <a className="circle-link" href="#introduction">
                <span>
                  Noa Mare&apos;yi
                  <br />
                  Keşfet
                </span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="scroll-cue" aria-hidden="true">
            <span>Keşfetmek için kaydır</span>
            <i />
          </div>
        </section>

        <section className="introduction section" id="introduction">
          <div className="introduction__label">
            <p className="eyebrow">Noa Mare hissi</p>
            <span>(01)</span>
          </div>
          <div className="introduction__statement" data-reveal>
            <h2>
              Mimarinin geri çekildiği, adanın kendini gösterdiği bir yer.
            </h2>
            <p>
              Milos&apos;un volkanik kıyısına işlenen Noa Mare; ışık, tuz ve ham
              taş üzerine dingin bir çalışma. Otuz iki oda, saklı bir koy ve
              sizden hiçbir şey istemeyen günler.
            </p>
          </div>
          <figure className="introduction__image image-reveal" data-reveal>
            <img
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=84"
              alt="Akdeniz'e özgü heykelsi taş mimari"
              loading="lazy"
            />
            <figcaption>
              Peyzajın üzerinde değil, onunla birlikte tasarlandı.
            </figcaption>
          </figure>
        </section>

        <section className="rooms-preview section">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Odalar & Süitler · (02)</p>
            <h2>
              Aceleye yer olmayan
              <br />
              <em>yaşam alanları.</em>
            </h2>
            <ArrowLink href="/rooms">Tüm Odaları İnceleyin</ArrowLink>
          </div>
          <div className="room-list">
            {rooms.map((room) => (
              <a
                href="/rooms"
                className="room-row"
                key={room.title}
                data-reveal
              >
                <span className="room-row__number">{room.number}</span>
                <div className="room-row__image">
                  <img
                    src={room.image}
                    alt={`${room.title}, Noa Mare`}
                    loading="lazy"
                  />
                </div>
                <div className="room-row__text">
                  <h3>{room.title}</h3>
                  <p>{room.meta}</p>
                </div>
                <span className="room-row__arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="experience-preview" data-experience-section>
          <div className="experience-preview__visual">
            {experiences.map(([label, image], index) => (
              <img
                key={label}
                src={image}
                alt=""
                className={index === 0 ? 'is-active' : ''}
                data-experience-image={index}
                loading="lazy"
              />
            ))}
            <div className="experience-preview__veil" />
          </div>
          <div className="experience-preview__content">
            <div className="experience-preview__intro" data-reveal>
              <p className="eyebrow">Adayı keşfetmenin yolları · (03)</p>
              <h2>
                Ada,
                <br />
                <em>sizin ritminizde.</em>
              </h2>
              <p>
                Işığı izleyin. Kahvaltıdan önce yüzün. Yolların ulaşamadığı
                yerlere yelken açın.
              </p>
            </div>
            <div className="experience-list">
              {experiences.map(([label], index) => (
                <a
                  href="/experiences"
                  key={label}
                  data-experience-target={index}
                  className={index === 0 ? 'is-active' : ''}
                >
                  <span>0{index + 1}</span>
                  <strong>{label}</strong>
                  <i>↗</i>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="dining-preview section">
          <div className="dining-preview__image image-reveal" data-reveal>
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1800&q=84"
              alt="Paylaşılan bir sofrada Akdeniz tabakları"
              loading="lazy"
            />
          </div>
          <div className="dining-preview__copy" data-reveal>
            <p className="eyebrow">Almyra Restoranı · (04)</p>
            <h2>Ege&apos;nin mevsimleri, tabağınızda.</h2>
            <p>
              Şef Eleni Vassou adanın ritmiyle pişiriyor: sabah teknelerinden
              balık, bahçemizden sebzeler ve volkanik topraklarda doğan
              şaraplar.
            </p>
            <div className="dining-preview__details">
              <span>
                Akşam yemeği
                <br />
                19:00—23:30
              </span>
              <span>
                Kıyıda özel masa
                <br />
                Rezervasyon ile
              </span>
            </div>
            <ArrowLink href="/restaurant">Gastronomiyi Keşfet</ArrowLink>
          </div>
        </section>

        <section className="philosophy">
          <div className="philosophy__image">
            <img
              src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1800&q=84"
              alt="Doğal ışıkla biçimlenen yalın taş iç mekân"
              loading="lazy"
            />
          </div>
          <div className="philosophy__copy">
            <p className="eyebrow">Felsefemiz · (05)</p>
            <blockquote data-reveal>
              “Lüks, daha fazlasını eklemek değil; neye dokunmamak gerektiğini
              bilmektir.”
            </blockquote>
            <p>
              Yerel taş, elde tamamlanan kireç sıva ve ada zanaatkârlarının
              sabırlı emeği her odayı biçimlendiriyor. Mimarimiz denizle
              gökyüzüne bir çerçeve; onlardan rol çalan bir unsur değil.
            </p>
            <ArrowLink href="/about">Hikâyemiz</ArrowLink>
          </div>
        </section>

        <section className="gallery-preview section">
          <div className="section-heading section-heading--row" data-reveal>
            <div>
              <p className="eyebrow">Adadan kesitler · (06)</p>
              <h2>
                Işık ve tuzun
                <br />
                <em>sessiz dengesi.</em>
              </h2>
            </div>
            <ArrowLink href="/gallery">Tüm Galeriyi Gör</ArrowLink>
          </div>
          <div className="gallery-preview__grid">
            <figure className="gallery-preview__a image-reveal" data-reveal>
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=84"
                alt="Deniz kıyısında güneş alan otel terası"
                loading="lazy"
              />
            </figure>
            <figure className="gallery-preview__b image-reveal" data-reveal>
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=84"
                alt="Özenli doğal iç mekân detayları"
                loading="lazy"
              />
            </figure>
            <figure className="gallery-preview__c image-reveal" data-reveal>
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=84"
                alt="Gün batımında dingin Akdeniz manzarası"
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        <section className="location section">
          <div className="location__map" data-reveal>
            <div className="location__coordinates">
              <span>36°44&apos;36.2&quot;N</span>
              <span>24°25&apos;35.4&quot;E</span>
            </div>
            <div className="location__mark">
              <i />
              <span>
                NOA
                <br />
                MARE
              </span>
            </div>
            <span className="location__sea">EGE DENİZİ</span>
          </div>
          <div className="location__copy" data-reveal>
            <p className="eyebrow">Milos&apos;un kıyısında · (07)</p>
            <h2>
              Ege&apos;nin daha sakin
              <br />
              bir kıyısında.
            </h2>
            <p>
              Milos Havalimanı&apos;ndan yirmi dakika uzaklıkta, Pollonia
              balıkçı köyünün ötesinde, açık renk taş bir patika Noa
              Mare&apos;ye ve özel koyuna iner.
            </p>
            <div className="travel-times">
              <span>
                <b>20 dk.</b> Milos Havalimanı&apos;ndan
              </span>
              <span>
                <b>18 dk.</b> Adamantas Limanı&apos;ndan
              </span>
              <span>
                <b>3 dk.</b> Pollonia köyüne
              </span>
            </div>
            <ArrowLink href="/contact">Yolculuğunuzu Planlayın</ArrowLink>
          </div>
        </section>

        <BookingCta />
      </main>
      <SiteFooter />
    </>
  );
}
