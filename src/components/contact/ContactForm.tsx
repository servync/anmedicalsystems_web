"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { CONTACT_SUBJECT_JOB_APPLY } from "@/lib/contactApply";

const SUBJECT_VALUES = [
  "product-quotation",
  "technical-support",
  "partnership",
  "general",
  CONTACT_SUBJECT_JOB_APPLY,
] as const;

type SubjectValue = (typeof SUBJECT_VALUES)[number] | "";

const SUBJECT_LABELS: Record<Exclude<SubjectValue, "">, string> = {
  "product-quotation": "Product Quotation",
  "technical-support": "Technical Support",
  partnership: "Partnership Inquiry",
  general: "General Information",
  [CONTACT_SUBJECT_JOB_APPLY]: "Job Apply",
};
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

function isSubjectValue(v: string | null): v is SubjectValue {
  return v !== null && (SUBJECT_VALUES as readonly string[]).includes(v);
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const subjectQ = searchParams.get("subject");
  const roleQ = searchParams.get("role");

  const [subject, setSubject] = useState<SubjectValue>("");
  const [details, setDetails] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState<"idle" | "success" | "error" | "info">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmittedSuccessfully, setHasSubmittedSuccessfully] = useState(false);

  useEffect(() => {
    if (isSubjectValue(subjectQ)) {
      setSubject(subjectQ);
    } else {
      setSubject("");
    }

    if (subjectQ === CONTACT_SUBJECT_JOB_APPLY && roleQ) {
      setDetails(`I am applying for: ${roleQ}\n\n`);
      return;
    }
    setDetails("");
  }, [subjectQ, roleQ]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;

    if (isSubmitting) return;
    if (hasSubmittedSuccessfully) {
      setStatusType("error");
      setStatusMessage("This inquiry is already submitted. Edit any field to submit again.");
      return;
    }

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatusType("error");
      setStatusMessage("Missing NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in environment.");
      return;
    }

    const formData = new FormData(formElement);
    const detailsValue = String(formData.get("message") ?? "");
    const alphabetCount = (detailsValue.match(/[A-Za-z]/g) ?? []).length;
    if (alphabetCount < 10) {
      setStatusType("error");
      setStatusMessage("Requirement details must contain at least 10 letters.");
      return;
    }
    if (detailsValue.length > 500) {
      setStatusType("error");
      setStatusMessage("Requirement details cannot exceed 500 characters.");
      return;
    }

    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    if (subject) {
      formData.append("subject", SUBJECT_LABELS[subject]);
    }

    setStatusType("info");
    setStatusMessage("Sending inquiry...");
    setIsSubmitting(true);

    try {
      const payload = Object.fromEntries(formData.entries());
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const raw = await response.text();
      let data: { success?: boolean; message?: string } = {};
      try {
        data = JSON.parse(raw) as { success?: boolean; message?: string };
      } catch {
        data = {
          success: false,
          message: "Unexpected response from Web3Forms.",
        };
      }

      if (response.ok && data.success) {
        setStatusType("success");
        setStatusMessage("Your inquiry has been sent successfully.");
        console.log("Your inquiry has been sent successfully.");
        setHasSubmittedSuccessfully(true);
        formElement.reset();
        console.log("subjectQ", subjectQ);
        if (isSubjectValue(subjectQ)) {
          setSubject(subjectQ);
        } else {
          setSubject("");
        }
        if (subjectQ === CONTACT_SUBJECT_JOB_APPLY && roleQ) {
          setDetails(`I am applying for: ${roleQ}\n\n`);
        } else {
          setDetails("");
        }
        return;
      }

      setStatusType("error");
      console.log(data.message ?? "Unable to send inquiry. Please try again.");
      setStatusMessage(data.message ?? "Unable to send inquiry. Please try again.");
    } catch (error) {
      setStatusType("error");
      console.error("[contact-form] Unable to send inquiry.", error);
      setStatusMessage("Unable to send inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className="space-y-6"
      onInput={() => {
        if (!hasSubmittedSuccessfully) return;
        setHasSubmittedSuccessfully(false);
        setStatusMessage("");
        setStatusType("idle");
      }}
      onSubmit={handleSubmit}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-label font-semibold text-primary uppercase">Full Name</label>
          <input
            className="w-full bg-surface-container-low border-0 rounded-md p-4 focus:ring-2 focus:ring-secondary/40 transition-all text-sm"
            type="text"
            name="name"
            autoComplete="name"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-label font-semibold text-primary uppercase">Organization</label>
          <input
            className="w-full bg-surface-container-low border-0 rounded-md p-4 focus:ring-2 focus:ring-secondary/40 transition-all text-sm"
            type="text"
            name="organization"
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
            name="email"
            autoComplete="email"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-label font-semibold text-primary uppercase">Phone Number</label>
          <input
            className="w-full bg-surface-container-low border-0 rounded-md p-4 focus:ring-2 focus:ring-secondary/40 transition-all text-sm"
            type="tel"
            name="phone"
            autoComplete="tel"
            required
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-xs font-label font-semibold text-primary uppercase">Subject</label>
        <select
          className="w-full bg-surface-container-low border-0 rounded-md p-4 focus:ring-2 focus:ring-secondary/40 transition-all text-sm cursor-pointer"
          name="inquiry_topic"
          value={subject}
          onChange={(e) => setSubject(e.target.value as SubjectValue)}
          required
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
          name="message"
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          maxLength={500}
          required
        />
      </div>
      <input
        aria-hidden="true"
        className="hidden"
        name="botcheck"
        tabIndex={-1}
        type="checkbox"
      />
      <button
        className="w-full py-4 bg-primary text-white font-label font-bold rounded-md shadow-lg shadow-primary/20 hover:bg-primary-container transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "Sending..." : "Submit Inquiry"}
      </button>
      <p
        aria-live="polite"
        className={`text-sm ${
          statusType === "success"
            ? "text-green-600"
            : statusType === "error"
              ? "text-red-600"
              : "text-on-surface-variant"
        }`}
      >
        {statusMessage}
      </p>
    </form>
  );
}
