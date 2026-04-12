"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT_SUBJECT_JOB_APPLY } from "@/lib/contactApply";

const SUBJECT_VALUES = [
  "product-quotation",
  "technical-support",
  "partnership",
  "general",
  CONTACT_SUBJECT_JOB_APPLY,
] as const;

type SubjectValue = (typeof SUBJECT_VALUES)[number] | "";

function isSubjectValue(v: string | null): v is SubjectValue {
  return v !== null && (SUBJECT_VALUES as readonly string[]).includes(v);
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const subjectQ = searchParams.get("subject");
  const roleQ = searchParams.get("role");

  const [subject, setSubject] = useState<SubjectValue>("");
  const [details, setDetails] = useState("");

  useEffect(() => {
    if (isSubjectValue(subjectQ)) {
      setSubject(subjectQ);
    } else {
      setSubject("");
    }

    if (subjectQ === CONTACT_SUBJECT_JOB_APPLY && roleQ) {
      const prefix = `I am applying for: ${roleQ}\n\n`;
      setDetails((prev) => {
        if (prev.trim().startsWith("I am applying for:")) return prev;
        return prefix + prev;
      });
    }
  }, [subjectQ, roleQ]);

  return (
    <form className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-label font-semibold text-primary uppercase">Full Name</label>
          <input
            className="w-full bg-surface-container-low border-0 rounded-md p-4 focus:ring-2 focus:ring-secondary/40 transition-all text-sm"
            type="text"
            autoComplete="name"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-label font-semibold text-primary uppercase">Organization</label>
          <input
            className="w-full bg-surface-container-low border-0 rounded-md p-4 focus:ring-2 focus:ring-secondary/40 transition-all text-sm"
            type="text"
            autoComplete="organization"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-label font-semibold text-primary uppercase">Email Address</label>
          <input
            className="w-full bg-surface-container-low border-0 rounded-md p-4 focus:ring-2 focus:ring-secondary/40 transition-all text-sm"
            type="email"
            autoComplete="email"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-label font-semibold text-primary uppercase">Phone Number</label>
          <input
            className="w-full bg-surface-container-low border-0 rounded-md p-4 focus:ring-2 focus:ring-secondary/40 transition-all text-sm"
            type="tel"
            autoComplete="tel"
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-xs font-label font-semibold text-primary uppercase">Subject</label>
        <select
          className="w-full bg-surface-container-low border-0 rounded-md p-4 focus:ring-2 focus:ring-secondary/40 transition-all text-sm cursor-pointer"
          value={subject}
          onChange={(e) => setSubject(e.target.value as SubjectValue)}
        >
          <option value="" disabled hidden>
            Select a subject
          </option>
          <option value="product-quotation">Product Quotation</option>
          <option value="technical-support">Technical Support</option>
          <option value="partnership">Partnership Inquiry</option>
          <option value="general">General Information</option>
          <option value={CONTACT_SUBJECT_JOB_APPLY}>Job Apply</option>
        </select>
      </div>
      <div className="space-y-2">
        <label className="text-xs font-label font-semibold text-primary uppercase">Requirement Details</label>
        <textarea
          className="w-full bg-surface-container-low border-0 rounded-md p-4 focus:ring-2 focus:ring-secondary/40 transition-all text-sm"
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />
      </div>
      <button
        className="w-full py-4 bg-primary text-white font-label font-bold rounded-md shadow-lg shadow-primary/20 hover:bg-primary-container transition-all cursor-pointer"
        type="button"
      >
        Submit Inquiry
      </button>
    </form>
  );
}
