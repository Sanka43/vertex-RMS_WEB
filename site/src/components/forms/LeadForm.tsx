"use client";

import { useState, type FormEvent } from "react";
import { z } from "zod";
import { brand } from "@/config/brand";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "date" | "textarea" | "select";
  options?: string[];
  required?: boolean;
  autoComplete?: string;
};

const phone = z.string().trim().regex(/^[+\d][\d\s()-]{6,19}$/, "Enter a valid phone number");
const text = (label: string, max = 120) => z.string().trim().min(1, `${label} is required`).max(max, `${label} is too long`);

export const contactSchema = z.object({
  name: text("Name"),
  email: z.string().trim().email("Enter a valid email address"),
  phone: phone.or(z.literal("")),
  subject: text("Subject", 150),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(2000, "Message is too long"),
});

export const demoSchema = z.object({
  restaurant: text("Restaurant name"),
  contact: text("Contact person"),
  email: z.string().trim().email("Enter a valid email address"),
  phone,
  type: text("Business type"),
  branches: z.coerce.number({ message: "Enter a number" }).int("Enter a whole number").min(1, "At least 1 branch").max(999, "Too many branches"),
  date: z.string().refine((v) => v === "" || v >= new Date().toISOString().slice(0, 10), "Choose today or a later date"),
  message: z.string().trim().max(2000, "Message is too long"),
});

type Status = "idle" | "invalid" | "notSent";

export function LeadForm({ kind, fields }: { kind: "contact" | "demo"; fields: Field[] }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const schema = kind === "contact" ? contactSchema : demoSchema;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const res = schema.safeParse(data);
    if (!res.success) {
      const next: Record<string, string> = {};
      for (const issue of res.error.issues) { const k = String(issue.path[0]); next[k] ??= issue.message; }
      setErrors(next);
      setStatus("invalid");
      const first = fields.find((f) => next[f.name]);
      if (first) document.getElementById(`${kind}-${first.name}`)?.focus();
      return;
    }
    setErrors({});
    // Sending is not wired yet (plan Phase 6, Forge). Do not pretend it was sent.
    setStatus("notSent");
  }

  const input = "mt-1 block w-full rounded-md border border-line bg-white px-3 py-2 text-base focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/30 aria-[invalid=true]:border-red-600";

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      {fields.map((f) => {
        const id = `${kind}-${f.name}`;
        const err = errors[f.name];
        const common = { id, name: f.name, autoComplete: f.autoComplete, "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${id}-err` : undefined, className: input };
        return (
          <div key={f.name} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
            <label htmlFor={id} className="text-sm font-semibold">{f.label}{f.required ? <span aria-hidden className="text-red-600"> *</span> : <span className="font-normal text-muted-600"> (optional)</span>}</label>
            {f.type === "textarea" ? <textarea rows={5} {...common} />
              : f.type === "select" ? <select defaultValue="" {...common}><option value="" disabled>Choose…</option>{f.options?.map((o) => <option key={o}>{o}</option>)}</select>
              : <input type={f.type ?? "text"} min={f.type === "number" ? 1 : undefined} {...common} />}
            {err && <p id={`${id}-err`} className="mt-1 text-sm text-red-600">{err}</p>}
          </div>
        );
      })}
      <div className="sm:col-span-2">
        <button type="submit" className="inline-flex h-11 items-center rounded-md bg-blue-600 px-6 font-semibold text-white hover:bg-blue-700">{kind === "contact" ? "Send message" : "Request demo"}</button>
        <div role="status" aria-live="polite" className="mt-4">
          {status === "invalid" && <p className="text-red-600">Please fix the highlighted fields.</p>}
          {status === "notSent" && (
            <p className="rounded-md border border-amber-500 bg-amber-50 p-4 text-amber-900">
              Your details look good, but online sending is not set up yet, so nothing was sent. Please contact {brand.name} directly{brand.contact.email !== "TBD" ? ` at ${brand.contact.email}` : ""}.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
