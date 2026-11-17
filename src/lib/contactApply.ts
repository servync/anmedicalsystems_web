/** Must match the Job Apply option `value` on the contact form. */
export const CONTACT_SUBJECT_JOB_APPLY = "job-apply";

/** Must match the Product Quotation option `value` on the contact form. */
export const CONTACT_SUBJECT_QUOTE = "product-quotation";

/** Contact page path with Product Quotation pre-selected and the product named in the message area. */
export function contactQuoteUrl(product: string, details?: string | null) {
  const params = new URLSearchParams();
  params.set("subject", CONTACT_SUBJECT_QUOTE);
  params.set("product", product.trim());
  if (details?.trim()) params.set("details", details.trim().slice(0, 300));
  return `/contact?${params.toString()}#contact-form`;
}

/** Message area text for a contact link: the role for Job Apply, the product for Product Quotation. */
export function contactPrefill(subject: string | null, role: string | null, product: string | null, details: string | null) {
  if (subject === CONTACT_SUBJECT_JOB_APPLY && role) return `I am applying for: ${role}\n\n`;
  if (subject === CONTACT_SUBJECT_QUOTE && product) {
    return [`I would like a quotation for: ${product}`, details && `Details: ${details}`].filter(Boolean).join("\n") + "\n\n";
  }
  return "";
}

/** Contact page path with Job Apply pre-selected; optional role seeds the message area. */
export function contactJobApplyUrl(role?: string) {
  const params = new URLSearchParams();
  params.set("subject", CONTACT_SUBJECT_JOB_APPLY);
  if (role?.trim()) params.set("role", role.trim());
  return `/contact?${params.toString()}#contact-form`;
}
