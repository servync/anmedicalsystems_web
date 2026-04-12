/** Must match the Job Apply option `value` on the contact form. */
export const CONTACT_SUBJECT_JOB_APPLY = "job-apply";

/** Contact page path with Job Apply pre-selected; optional role seeds the message area. */
export function contactJobApplyUrl(role?: string) {
  const params = new URLSearchParams();
  params.set("subject", CONTACT_SUBJECT_JOB_APPLY);
  if (role?.trim()) params.set("role", role.trim());
  return `/contact?${params.toString()}#contact-form`;
}
