import { Mail, MapPin, Phone } from "lucide-react";
import { PublicPage } from "@/components/public-page";

export default function ContactPage() {
  return (
    <PublicPage
      eyebrow="Kontakt a rezervace"
      title="Rezervace pobytu, stolu nebo eventu"
      description="Kontaktujte nás s rezervací pobytu, stolu nebo soukromé akce. Rádi vám pomůžeme s plánováním návštěvy The Botel."
    >
      <section className="page-section">
        <div className="card-grid">
          <article className="feature-card">
            <Phone size={24} aria-hidden="true" />
            <h3>Telefon</h3>
            <p><a className="text-link" href="tel:+420778439508">+420 778 439 508</a></p>
          </article>
          <article className="feature-card">
            <Mail size={24} aria-hidden="true" />
            <h3>E-mail</h3>
            <p><a className="text-link" href="mailto:info@thebotel.cz">info@thebotel.cz</a></p>
          </article>
          <article className="feature-card">
            <MapPin size={24} aria-hidden="true" />
            <h3>Adresa</h3>
            <p className="muted">U Libeňského mostu 1<br />180 00, Praha 8</p>
          </article>
        </div>
      </section>
    </PublicPage>
  );
}
