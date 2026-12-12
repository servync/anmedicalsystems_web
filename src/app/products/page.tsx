import { getSiteSnapshot, siteBaseUrl } from "@/lib/site-snapshot";
import { catalogFromSnapshot } from "@/lib/site-content";
import { siteDetailsFrom } from "@/lib/site-details";
import { digitalRadiographyCatalog, ultrasoundCatalog } from "./product-catalog-data";
import { ProductsView } from "./ProductsView";

export default async function Products() {
  const snapshot = await getSiteSnapshot();
  const catalog = snapshot && catalogFromSnapshot(snapshot, siteBaseUrl());
  const { installations, years, team, partnerRank } = siteDetailsFrom(snapshot).facts;

  return (
    <ProductsView
      ultrasound={catalog ? catalog.ultrasound : ultrasoundCatalog}
      digitalRadiography={catalog ? catalog.digitalRadiography : digitalRadiographyCatalog}
      facts={{ installations, years, team, partnerRank }}
    />
  );
}
