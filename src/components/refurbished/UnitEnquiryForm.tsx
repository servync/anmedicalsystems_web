"use client";

import { useState, type FormEvent } from "react";
import { submitToWeb3Forms } from "@/lib/web3forms";

type Status = { type: "idle" | "success" | "error" | "info"; message: string };

const inputClass =
  "w-full bg-surface-container-low border-0 rounded-md p-3 focus:ring-2 focus:ring-secondary/40 transition-all text-sm";
const labelClass = "text-xs font-label font-semibold text-primary uppercase";

/** Enquiry form that names the refurbished unit; sent through Web3Forms like the contact form. */
export function UnitEnquiryForm({ unitTitle, unitSlug }: { unitTitle: string; unitSlug: string }) {
  const [status, setStatus] = useState<Status>({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;
    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    formData.append("subject", `Refurbished enquiry: ${unitTitle}`);
    formData.append("listing", `${unitTitle} (${window.location.origin}/refurbished/${unitSlug})`);

    setStatus({ type: "info", message: "Sending enquiry..." });
    setIsSubmitting(true);
    try {
      const result = await submitToWeb3Forms(formData);
      if (result.success) {
        setStatus({ type: "success", message: "Thank you. Our team will contact you about this unit shortly." });
        formElement.reset();
        return;
      }
      setStatus({ type: "error", message: result.message ?? "Unable to send enquiry. Please try again." });
    } catch (error) {
      console.error("[unit-enquiry] Unable to send enquiry.", error);
      setStatus({ type: "error", message: "Unable to send enquiry. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form id="enquire" className="scroll-mt-28 space-y-4" onSubmit={handleSubmit} aria-label={`Enquire about ${unitTitle}`}>
      <div className="space-y-1.5">
        <label className={labelClass} htmlFor="enquiry-name">Full Name</label>
        <input id="enquiry-name" className={inputClass} type="text" name="name" autoComplete="name" required />
      </div>
      <div className="space-y-1.5">
        <label className={labelClass} htmlFor="enquiry-phone">Phone Number</label>
        <input id="enquiry-phone" className={inputClass} type="tel" name="phone" autoComplete="tel" required />
      </div>
      <div className="space-y-1.5">
        <label className={labelClass} htmlFor="enquiry-organization">Organization</label>
        <input id="enquiry-organization" className={inputClass} type="text" name="organization" autoComplete="organization" />
      </div>
      <input aria-hidden="true" className="hidden" name="botcheck" tabIndex={-1} type="checkbox" />
      <button
        className="w-full min-h-11 py-3 bg-primary text-white font-label font-bold rounded-md shadow-lg shadow-primary/20 hover:bg-primary-container transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "Sending..." : "Enquire About This Unit"}
      </button>
      <p
        aria-live="polite"
        className={`text-sm empty:hidden ${
          status.type === "success" ? "text-green-600" : status.type === "error" ? "text-red-600" : "text-on-surface-variant"
        }`}
      >
        {status.message}
      </p>
    </form>
  );
}
