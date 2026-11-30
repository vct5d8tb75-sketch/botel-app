import Link from "next/link";
import { PublicPage } from "@/components/public-page";
import { SiteGallery } from "../galerie/site-gallery";
import { siteGallery } from "@/lib/site-gallery";

export default function TerracePage() {
  return <PublicPage eyebrow="Horní paluba" title="SUNDECK a HORIZON" description="Otevřené posezení SUNDECK a zastíněná část HORIZON pod dvěma stanovými plachtami. Společný bar je součástí obou částí horní paluby.">
    <section className="page-section">
      <div className="hero-actions"><Link className="button" href="/galerie/#sundeck">Galerie SUNDECK</Link><Link className="button secondary" href="/galerie/#horizon">Galerie HORIZON</Link></div>
      <SiteGallery groups={siteGallery.filter((group) => group.id === "sundeck" || group.id === "horizon")} />
    </section>
  </PublicPage>;
}
