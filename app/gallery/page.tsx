import type { Metadata } from 'next';
import { PageHero, SiteFrame } from '@/components/site-chrome';

export const metadata: Metadata = {
  title: 'Galeri — NOA MARE',
  description:
    'Noa Mare’de mimari, deniz, gastronomi ve ada yaşamından görsel bir seçki.',
};

const images = [
  [
    'stay',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=84',
    'Ege’nin üzerinde taş teraslar',
  ],
  [
    'details',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=84',
    'Elde tamamlanan doğal iç mekân',
  ],
  [
    'island',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=84',
    'Günün son ışığında Milos',
  ],
  [
    'stay',
    'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=84',
    'Taş ve keten içinde dingin bir süit',
  ],
  [
    'taste',
    'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=84',
    'Mevsimin şekillendirdiği sofra',
  ],
  [
    'sea',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=84',
    'Saklı koy',
  ],
  [
    'details',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=84',
    'Mimari ve gölge',
  ],
  [
    'sea',
    'https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1600&q=84',
    'Yolların ötesine yelken',
  ],
  [
    'island',
    'https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=1400&q=84',
    'Kikladlar boyunca beyaz patikalar',
  ],
];

export default function GalleryPage() {
  return (
    <SiteFrame>
      <main>
        <PageHero
          eyebrow="Galeri · 04"
          title={
            <>
              Işık. Taş.
              <br />
              <em>Deniz. Yeniden.</em>
            </>
          }
          description="Noa Mare’den ve onu biçimlendiren adadan kesitler."
          image="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2400&q=88"
          imageAlt="Kıyıdaki bir otelde güneşli havuz ve taş teraslar"
        />
        <section className="gallery-page section">
          <div
            className="gallery-filter"
            role="group"
            aria-label="Galeriyi filtrele"
          >
            <button className="is-active" data-gallery-filter="all">
              Tümü
            </button>
            <button data-gallery-filter="stay">Konaklama</button>
            <button data-gallery-filter="sea">Deniz</button>
            <button data-gallery-filter="taste">Mutfak</button>
            <button data-gallery-filter="island">Ada</button>
            <button data-gallery-filter="details">Detaylar</button>
          </div>
          <div className="gallery-masonry">
            {images.map(([category, src, alt], index) => (
              <figure
                key={src}
                className={`gallery-item gallery-item--${(index % 4) + 1}`}
                data-gallery-item={category}
                data-reveal
              >
                <div>
                  <img src={src} alt={alt} loading="lazy" />
                </div>
                <figcaption>
                  <span>{alt}</span>
                  <span>0{index + 1}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
