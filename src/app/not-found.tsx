import { NotFoundPanel } from "@/components/NotFoundPanel";

export default function NotFound() {
  return (
    <NotFoundPanel
      icon="search_off"
      title="Page not found"
      text="The page you are looking for may have moved. Try one of these instead."
      links={[
        { href: "/", label: "Go to Home", primary: true },
        { href: "/products", label: "Products" },
        { href: "/refurbished", label: "Refurbished" },
        { href: "/contact", label: "Contact Us" },
      ]}
    />
  );
}
