/**
 * One-time import of the website's built-in product catalogue, vacancies and home page content into
 * Servync website publishing, so the first publish from Servync does not replace today's content.
 *
 *   SERVYNC_API_URL=https://api.example.com SERVYNC_TOKEN=<admin access token> npx jiti scripts/import-into-servync.ts
 *
 * Safe to re-run: items Servync already has (same product name in the same series, or the same
 * vacancy title and location, or home page content already saved) are skipped. Each imported item is published.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { digitalRadiographyCatalog, ultrasoundCatalog } from "../src/app/products/product-catalog-data";
import { careersOpenings } from "../src/data/careersOpenings";
import { COMPANY_NAME } from "../src/constants";

const api = process.env.SERVYNC_API_URL?.replace(/\/+$/, "");
const token = process.env.SERVYNC_TOKEN;
if (!api || !token) {
  console.error("Set SERVYNC_API_URL and SERVYNC_TOKEN (an admin access token).");
  process.exit(1);
}

async function call<T>(method: string, route: string, body?: unknown): Promise<T> {
  const isForm = body instanceof FormData;
  const res = await fetch(`${api}/api/website${route}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, ...(body && !isForm ? { "Content-Type": "application/json" } : {}) },
    body: isForm ? body : body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${route} -> ${res.status} ${text.slice(0, 200)}`);
  return (text ? JSON.parse(text) : null) as T;
}

async function uploadImage(publicPath: string): Promise<string> {
  const file = await readFile(path.join(process.cwd(), "public", publicPath));
  const form = new FormData();
  form.append("file", new Blob([file]), path.basename(publicPath));
  return (await call<{ image: string }>("POST", "/images", form)).image;
}

const lines = [
  { line: "Ultrasound", series: ultrasoundCatalog },
  { line: "DigitalRadiography", series: digitalRadiographyCatalog },
] as const;

async function importCatalog() {
  const existing = await call<{ name: string; series: string }[]>("GET", "/catalog");
  const have = new Set(existing.map((c) => `${c.series}|${c.name.trim().toLowerCase()}`));
  let sortOrder = 0;
  for (const { line, series } of lines) {
    for (const group of series) {
      for (const item of group.items) {
        sortOrder += 10;
        if (have.has(`${group.id}|${item.name.trim().toLowerCase()}`)) {
          console.log(`skip  product ${item.name} (already in Servync)`);
          continue;
        }
        const image = item.img ? await uploadImage(item.img) : null;
        const created = await call<{ id: number }>("POST", "/catalog", {
          name: item.name, description: item.desc, image, link: item.href, line, series: group.id, sortOrder,
        });
        await call("POST", `/catalog/${created.id}/publish`);
        console.log(`added product ${item.name}`);
      }
    }
  }
}

async function importVacancies() {
  const existing = await call<{ title: string; location: string }[]>("GET", "/vacancies");
  const key = (title: string, location: string) => `${title.trim().toLowerCase()}|${location.trim().toLowerCase()}`;
  const have = new Set(existing.map((v) => key(v.title, v.location)));
  for (const [index, v] of careersOpenings.entries()) {
    if (have.has(key(v.title, v.location))) {
      console.log(`skip  vacancy ${v.title} (already in Servync)`);
      continue;
    }
    const created = await call<{ id: number }>("POST", "/vacancies", {
      category: v.category, title: v.title, location: v.location, employmentType: v.employmentType,
      experience: v.experience, responsibilities: v.responsibilities, sortOrder: (index + 1) * 10,
    });
    await call("POST", `/vacancies/${created.id}/publish`);
    console.log(`added vacancy ${v.title}`);
  }
}

/**
 * Home page content as the live site shows it today. The careers hero is left alone: its built-in
 * version highlights part of the headline, which plain published text cannot reproduce.
 */
async function importHomePage() {
  const page = await call<{ content: unknown }>("GET", "/pages/home");
  if (page.content) {
    console.log("skip  home page content (already in Servync)");
    return;
  }
  const gallery = [];
  for (const n of [1, 2, 3, 4, 5, 6, 7, 9, 10]) {
    gallery.push({ image: await uploadImage(`/images/gallery/${n}_gallary.jpg`), caption: null });
  }
  await call("PUT", "/pages/home", {
    content: {
      headline: "Trusted Samsung Medical Equipment Distribution Partner",
      description:
        "We provide cutting-edge Samsung diagnostic solutions and premium medical equipment to healthcare institutions across India, ensuring precision and reliability in every clinical setting.",
      heroImage: await uploadImage("/images/hero-equipment.jpg"),
      stats: [
        { value: "11+", label: "Years of Excellence" },
        { value: "800+", label: "Healthcare Institutions" },
        { value: "35+", label: "Dedicated Professionals" },
        { value: "#1", label: "Samsung Partner" },
      ],
      vision: `To establish ${COMPANY_NAME} as a nationally recognized leader in healthcare technology, known for innovation, trust, and excellence in medical equipment solutions.`,
      mission:
        "To empower healthcare providers with cutting-edge diagnostic technology while maintaining the highest standards of service, integrity, and customer satisfaction",
      strength: `With a dedicated team of over 35+ professionals and a client base exceeding 800+ institutions, ${COMPANY_NAME} stands on the pillars of trust, service excellence, and consistent growth`,
      gallery,
    },
  });
  await call("POST", "/pages/home/publish");
  console.log("added home page content");
}

await importCatalog();
await importVacancies();
await importHomePage();
console.log("Done. Servync publishes the website snapshot in the background.");
