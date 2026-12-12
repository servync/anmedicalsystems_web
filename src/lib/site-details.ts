/**
 * Contacts and key numbers shown across the site: the published Site details record, or the built-in
 * values below when nothing valid is published. Pure functions only; fetching lives in site-snapshot.ts.
 */
import { COMPANY_PHONE_HREF } from "@/constants";
import type { SiteSnapshot, SnapshotSite, SocialNetwork } from "./snapshot-schema";

export type SiteDetails = {
  phones: { label: string | null; display: string; href: string }[];
  whatsappHref: string | null;
  emails: { label: string | null; address: string; href: string }[];
  /** The first office is the head office. */
  offices: { city: string; region: string | null; address: string | null; mapUrl: string | null }[];
  hours: string | null;
  social: Record<SocialNetwork, string | null>;
  facts: {
    foundedYear: number;
    /** "Since 2015" */
    since: string;
    /** "11+" */
    years: string;
    installations: string;
    team: string;
    partnerRank: string | null;
    offices: number;
  };
};

const BUILT_IN_FOUNDED_YEAR = 2015;

/** "+918299041126" → "+91 82990 41126"; any other number is shown as stored. */
export function formatPhone(e164: string): string {
  const india = /^\+91([0-9]{5})([0-9]{5})$/.exec(e164);
  return india ? `+91 ${india[1]} ${india[2]}` : e164;
}

function phoneEntry(label: string | null, number: string): SiteDetails["phones"][number] {
  return { label, display: formatPhone(number), href: `tel:${number}` };
}

const emailEntry = (label: string | null, address: string) => ({ label, address, href: `mailto:${address}` });

/** Years in business as "11+", computed from the founding year (the built-in value moves with the clock). */
function yearsSince(foundedYear: number): string {
  return `${Math.max(0, new Date().getUTCFullYear() - foundedYear)}+`;
}

function builtInDetails(): SiteDetails {
  return {
    phones: [phoneEntry(null, COMPANY_PHONE_HREF.replace(/^tel:/, ""))],
    whatsappHref: null,
    emails: [emailEntry(null, "anmedicalsystems01@gmail.com")],
    offices: [
      {
        city: "Lucknow",
        region: null,
        address: "C-133 /A, sector-A Mahanagar,\nBehind Bhao Rao Devras Civil Hospital,\nLucknow, Uttar Pradesh, India - 226006",
        mapUrl: "https://google.com/maps?q=26.8750954,80.9533903&z=17&hl=en",
      },
      { city: "Varanasi", region: "Eastern UP", address: null, mapUrl: null },
      { city: "Prayagraj", region: "Central UP", address: null, mapUrl: null },
      { city: "Kanpur", region: "Central UP", address: null, mapUrl: null },
      { city: "Bareilly", region: "Western UP", address: null, mapUrl: null },
      { city: "Moradabad", region: "Western UP", address: null, mapUrl: null },
    ],
    hours: null,
    social: { facebook: "https://www.facebook.com/anms01", instagram: null, linkedin: null, youtube: null, x: null },
    facts: {
      foundedYear: BUILT_IN_FOUNDED_YEAR,
      since: `Since ${BUILT_IN_FOUNDED_YEAR}`,
      years: yearsSince(BUILT_IN_FOUNDED_YEAR),
      installations: "800+",
      team: "35+",
      partnerRank: "#1",
      offices: 6,
    },
  };
}

/** Today's website values, used whenever no valid Site details record is published. */
export const DEFAULT_SITE_DETAILS: SiteDetails = builtInDetails();

function fromSite(site: SnapshotSite): SiteDetails {
  const { facts } = site;
  return {
    phones: site.phones.map((p) => phoneEntry(p.label, p.number)),
    whatsappHref: site.whatsapp ? `https://wa.me/${site.whatsapp.slice(1)}` : null,
    emails: site.emails.map((e) => emailEntry(e.label, e.address)),
    offices: site.offices,
    hours: site.hours,
    // No social link published at all → keep the built-in ones rather than dropping them from the live site.
    social: Object.values(site.social).some(Boolean) ? site.social : builtInDetails().social,
    facts: {
      foundedYear: facts.foundedYear,
      since: `Since ${facts.foundedYear}`,
      years: facts.years,
      installations: facts.installations,
      team: facts.team,
      partnerRank: facts.partnerRank,
      offices: facts.offices,
    },
  };
}

/** The published record replaces the built-in values (no record → built-in); with no social link at all, the built-in links stay. */
export function siteDetailsFrom(snapshot: SiteSnapshot | null): SiteDetails {
  return snapshot?.site ? fromSite(snapshot.site) : builtInDetails();
}

/** Address on one line (stored addresses may contain line breaks). */
export function oneLine(text: string): string {
  return text.replace(/\s*\n\s*/g, " ");
}
