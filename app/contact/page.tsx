import type { Metadata } from 'next';
import { SiteFrame } from '@/components/site-chrome';

export const metadata: Metadata = {
  title: 'Konaklamanızı Planlayın — NOA MARE',
  description: 'Milos’taki Noa Mare konaklamanızı planlamaya başlayın.',
};

export default function ContactPage() {
  return (
    <SiteFrame>
      <main className="contact-page">
        <section className="contact-intro">
          <div data-reveal>
            <p className="eyebrow">Konaklamanızı Planlayın · 06</p>
            <h1>
              Ege&apos;deki
              <br />
              <em>hikâyeniz burada başlar.</em>
            </h1>
            <p>
              Hayal ettiğiniz konaklamayı kısaca anlatın. Rezervasyon
              ekibimizden biri size bir gün içinde dönüş yapacaktır.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=86"
            alt="Açık renk bir kıyının yanında berrak Ege suları"
          />
        </section>
        <section className="inquiry section">
          <form className="inquiry-form" data-inquiry-form noValidate>
            <div className="form-row">
              <label>
                Adınız
                <input name="firstName" autoComplete="given-name" required />
              </label>
              <label>
                Soyadınız
                <input name="lastName" autoComplete="family-name" required />
              </label>
            </div>
            <label>
              E-posta
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <div className="form-row">
              <label>
                Planlanan Giriş Tarihi
                <input name="arrival" type="date" required />
              </label>
              <label>
                Planlanan Çıkış Tarihi
                <input name="departure" type="date" required />
              </label>
            </div>
            <div className="form-row">
              <label>
                Misafir Sayısı
                <select name="guests" defaultValue="2">
                  <option value="1">1 misafir</option>
                  <option value="2">2 misafir</option>
                  <option value="3">3 misafir</option>
                  <option value="4">4 misafir</option>
                  <option value="5">5+ misafir</option>
                </select>
              </label>
              <label>
                Oda Tercihiniz
                <select name="room" defaultValue="">
                  <option value="">Tercihim yok</option>
                  <option>Deniz Süiti</option>
                  <option>Avlu Süiti</option>
                  <option>Noa Villa</option>
                </select>
              </label>
            </div>
            <label>
              Mesajınız
              <textarea
                name="message"
                rows={4}
                placeholder="Bir kutlama, sakin bir hafta, denizde geçen günler…"
              />
            </label>
            <label className="consent">
              <input type="checkbox" required />
              <span>
                Bu taleple ilgili Noa Mare&apos;nin benimle iletişime geçmesini
                kabul ediyorum.
              </span>
            </label>
            <button className="submit-button" type="submit">
              <span>Talep Gönder</span>
              <i aria-hidden="true">↗</i>
            </button>
            <p
              className="form-status"
              role="status"
              aria-live="polite"
              data-form-status
            />
          </form>
          <aside className="contact-details" data-reveal>
            <div>
              <p className="eyebrow">Rezervasyon</p>
              <p>
                <a href="mailto:stay@noamare.com">stay@noamare.com</a>
                <br />
                <a href="tel:+302287071240">+30 22870 71240</a>
              </p>
            </div>
            <div>
              <p className="eyebrow">Konum</p>
              <p>
                Noa Mare
                <br />
                Pollonia, Milos
                <br />
                848 00, Yunanistan
              </p>
            </div>
            <div>
              <p className="eyebrow">Ulaşım</p>
              <p>
                Atina&apos;dan Milos&apos;a doğrudan uçuş 40 dakika sürer.
                Havalimanı veya limandan özel transfer her konaklamaya dâhildir.
              </p>
            </div>
          </aside>
        </section>
      </main>
    </SiteFrame>
  );
}
