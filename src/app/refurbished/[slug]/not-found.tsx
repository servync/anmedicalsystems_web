import { NotFoundPanel } from "@/components/NotFoundPanel";

/** A unit link that is not on the website (removed, or sold long ago). */
export default function RefurbishedUnitNotFound() {
  return (
    <NotFoundPanel
      icon="inventory_2"
      title="This unit is no longer available"
      text="It may have been sold or taken off the website. See the units available now, or tell us what you are looking for."
      links={[
        { href: "/refurbished", label: "See Available Units", primary: true },
        { href: "/contact", label: "Contact Us" },
      ]}
    />
  );
}
