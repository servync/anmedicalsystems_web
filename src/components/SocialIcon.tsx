import type { SocialNetwork } from "@/lib/snapshot-schema";

export const SOCIAL_NETWORKS: { key: SocialNetwork; label: string }[] = [
  { key: "facebook", label: "Facebook" },
  { key: "instagram", label: "Instagram" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "youtube", label: "YouTube" },
  { key: "x", label: "X" },
];

/** Set social links in display order. */
export function socialLinks(social: Record<SocialNetwork, string | null>) {
  return SOCIAL_NETWORKS.flatMap((n) => {
    const href = social[n.key];
    return href ? [{ ...n, href }] : [];
  });
}

/** Simple brand marks in currentColor; decorative, so the link around them carries the name. */
export function SocialIcon({ network, className = "w-5 h-5" }: { network: SocialNetwork; className?: string }) {
  switch (network) {
    case "facebook":
      return (
        <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden>
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    case "instagram":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden>
          <rect x="3" y="9" width="4" height="12" />
          <circle cx="5" cy="5" r="2" />
          <path d="M10 9h3.8v1.7c.6-1 1.9-2 3.9-2 3.3 0 4.3 2.1 4.3 5.3V21h-4v-6.2c0-1.6-.4-2.8-1.9-2.8-1.6 0-2.1 1.2-2.1 2.8V21h-4z" />
        </svg>
      );
    case "youtube":
      return (
        <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden>
          <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.75 15.3V8.7L15.5 12z" />
        </svg>
      );
    case "x":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
          <path d="M4 4l16 16M20 4L4 20" />
        </svg>
      );
  }
}
