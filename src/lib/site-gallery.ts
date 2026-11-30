import catalog from "../../public/photo-catalog.json";
import { interiorGallery, marinaGallery } from "./gallery-assets";

const legacyPhotos = [...marinaGallery, ...interiorGallery];
const categories = [
  ["ekonomy", "Ekonomy"], ["superior", "SUPERIOR"], ["deluxe", "Deluxe"], ["dalsi-pokoje", "Další pokoje"],
  ["snidanovy-salonek", "Snídaňový salónek"], ["paluba-klub", "Paluba KLUB"], ["sundeck", "SUNDECK"],
  ["horizon", "Horizon"], ["the-aft", "The AFT"], ["bary-interiery", "Bary a interiéry"],
  ["svatby", "Svatby"], ["eventy", "Eventy"], ["botel-praha", "Botel a Praha"], ["posadka", "Posádka"],
];

function categoryFor(src: string) {
  if (src.startsWith("/rooms/ekonomy/")) return "Ekonomy";
  if (src.startsWith("/rooms/superrior/")) return "SUPERIOR";
  if (src.startsWith("/rooms/deluxe/")) return "Deluxe";
  if (src.startsWith("/decks/aft/")) return "The AFT";
  if (src.startsWith("/decks/klub/")) return "Paluba KLUB";
  if (src.startsWith("/decks/horizon/")) return "Horizon";
  if (src === "/marina-gallery/interior/interior-06.jpg") return "Paluba KLUB";
  if (src.startsWith("/restaurants/")) return "Snídaňový salónek";
  if (src.startsWith("/weddings/")) return "Svatby";
  if (src.startsWith("/crew/")) return "Posádka";
  if (src.startsWith("/terrace-") || src === "/homepage-vltava-perspective.webp") return "SUNDECK";
  const legacy = legacyPhotos.find((photo) => photo.src === src);
  if (legacy?.category === "Pokoje") return "Další pokoje";
  if (legacy?.category === "Restaurace") return "Snídaňový salónek";
  if (legacy?.category === "Terasa") return "SUNDECK";
  if (legacy?.category === "Eventy") return "Eventy";
  if (legacy) return "Bary a interiéry";
  return "Botel a Praha";
}

export const siteGallery = categories.map(([id, category]) => ({
  id, category,
  notice: id === "the-aft" ? "Připravujeme pro vás letní bar na zadní palubě THE AFT. Prohlédněte si vizualizace budoucí podoby baru a terasy. Součástí plánované úpravy je také stání pro lodě u letního baru." : undefined,
  photos: catalog.photos.filter((photo) => categoryFor(photo.asset) === category || (id === "horizon" && photo.asset === "/terrace-sun-deck-bar.jpg")).map((photo) => ({
    src: photo.asset as `/${string}`,
    number: photo.number,
    alt: "description" in photo ? String(photo.description) : legacyPhotos.find((item) => item.src === photo.asset)?.title ?? (category === "Posádka" ? "Kapitán The Botel" : category === "SUNDECK" || category === "Horizon" ? "Horní paluba The Botel" : "The Botel na Vltavě v Praze"),
  })),
})).filter((group) => group.photos.length > 0 || group.notice);
