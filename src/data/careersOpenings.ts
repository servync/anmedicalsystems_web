export type CareerOpening = {
  id: string;
  category: string;
  title: string;
  location: string;
  employmentType: string;
  experience: string;
  responsibilities: string[];
};

export const CAREERS_CANDIDATE_NOTE =
  "Candidates should have good communication skills, basic technical understanding, and willingness to travel.";

export const careersOpenings: CareerOpening[] = [
  {
    id: "accountant-admin-lucknow",
    category: "Administration",
    title: "Accountant Cum Admin",
    location: "Lucknow",
    employmentType: "Full-Time",
    experience: "1–2 years in accounting and administrative roles.",
    responsibilities: [
      "Manage daily accounting entries, billing, and invoicing.",
      "Maintain GST records, compliance, and financial documentation.",
      "Handle office administration, coordination, and documentation.",
      "Maintain vendor records and payment tracking.",
      "Support management in financial reporting and MIS preparation.",
      "Ensure smooth office operations and record keeping.",
    ],
  },
  {
    id: "senior-sales-prayagraj-varanasi",
    category: "Sales",
    title: "Senior Sales Executive",
    location: "Prayagraj & Varanasi",
    employmentType: "Full-Time",
    experience: "2–5 years in medical equipment / healthcare sales.",
    responsibilities: [
      "Drive sales of premium ultrasound and radiology equipment.",
      "Build strong relationships with doctors, hospitals, and diagnostic centers.",
      "Conduct product demonstrations and presentations.",
      "Handle high-value client interactions and negotiations.",
      "Identify new business opportunities in the assigned territory.",
      "Achieve monthly and quarterly sales targets.",
      "Coordinate with service and technical teams for client satisfaction.",
    ],
  },
  {
    id: "sales-executive-lucknow",
    category: "Sales",
    title: "Sales Executive",
    location: "Lucknow",
    employmentType: "Full-Time",
    experience: "1–3 years in sales (medical or similar field preferred).",
    responsibilities: [
      "Promote and sell ultrasound and medical equipment.",
      "Visit clinics, hospitals, and diagnostic centers regularly.",
      "Generate leads and follow up with potential customers.",
      "Assist senior sales team in closing deals.",
      "Maintain customer database and sales reports.",
      "Achieve assigned sales targets.",
    ],
  },
];
