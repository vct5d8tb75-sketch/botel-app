import { PublicPage } from "@/components/public-page";
import { EconomyGallery } from "../pokoje/ekonomy/room-gallery";

const riverPhotos = [
  [554, "Snídaňový salónek s kulatými okny"],
  [555, "Stůl s květinami u kulatého okna"],
  [557, "Snídaňový bufet s ovocem a studeným občerstvením"],
  [560, "Květinová dekorace na stole v restauraci"],
  [556, "Posezení v restauraci a kávový bar"],
  [904, "Sladké pečivo na snídaňovém bufetu"],
  [563, "Teplá nabídka snídaňového bufetu"],
  [580, "Čajový koutek s konvičkami"],
  [575, "Detail sladkého pečiva a svíčky"],
] as const;

const venues = [
  {
    name: "Paluba KLUB",
    href: "/galerie/#paluba-klub",
    link: "Galerie PALUBY KLUB",
    text: "Hlavni bar The Botel pro vecerni provoz, drinky a setkani.",
  },
  {
    name: "SUNDECK",
    href: "/galerie/#sundeck",
    link: "Galerie SUNDECK",
    text: "Otevřené posezení na horní palubě s výhledem na řeku a společným barem.",
  },
  {
    name: "HORIZON",
    href: "/galerie/#horizon",
    link: "Galerie HORIZON",
    text: "Posezení ve stínu dvou stanových plachet se společným barem horní paluby.",
  },
  {
    name: "The AFT (připravujeme)",
    href: "/galerie/#the-aft",
    link: "Galerie THE AFT",
    text: "Letní bar na zadní palubě připravujeme. Součástí plánu je také stání pro lodě u baru.",
  },
];

export default function RestaurantPage() {
  return (
    <PublicPage
      eyebrow="Restaurace a bar"
      title="Snídaňový salónek"
      description="Snídaně na vodě s výhledem na Vltavu. Objevte také bary a společenské paluby The Botel."
    >
      <section id="the-river" className="page-section" aria-label="Fotogalerie Snídaňový salónek">
        <div className="section-head">
          <div>
            <span className="eyebrow">Snídaně na vodě</span>
            <h2>SNÍDAŇOVÝ SALÓNEK</h2>
          </div>
          <p>Prohlédněte si restauraci a snídaňový bufet. Kliknutím fotografii zvětšíte.</p>
        </div>
        <EconomyGallery photos={riverPhotos} category="Snídaňový salónek" assetDirectory="/restaurants/the-river" thumbnails={false} />
      </section>
      <section className="page-section">
        <div className="section-head"><div><span className="eyebrow">Objevte další paluby</span><h2>PALUBY A BARY THE BOTEL</h2></div></div>
        <div className="card-grid">
          {venues.map((venue) => (
            <article className="feature-card" key={venue.name}>
              <h3>{venue.name}</h3>
              <p className="muted">{venue.text}</p>
              <a className="button secondary" href={venue.href}>{venue.link}</a>
            </article>
          ))}
        </div>
      </section>
    </PublicPage>
  );
}
