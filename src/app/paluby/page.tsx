import { PublicPage } from "@/components/public-page";
import { SiteGallery } from "../galerie/site-gallery";
import { siteGallery } from "@/lib/site-gallery";

const deckIds = ["paluba-klub", "sundeck", "horizon", "the-aft"];

export default function DecksPage() {
  return <PublicPage eyebrow="Paluby The Botel" title="Každá paluba má svůj příběh" description="Prohlédněte si Palubu KLUB, otevřený SUNDECK, zastíněný Horizon a připravovaný THE AFT. Vyberte si prostor pro posezení i soukromou akci.">
    <section className="page-section">
      <SiteGallery groups={siteGallery.filter((group) => deckIds.includes(group.id))} />
    </section>
  </PublicPage>;
}
