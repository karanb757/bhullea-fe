"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormData } from "@/lib/validations/contact";

const fields = [
  { id: "name", label: "Name", type: "text", autoComplete: "name" },
  { id: "email", label: "Email", type: "email", autoComplete: "email" },
  { id: "subject", label: "Subject", type: "text", autoComplete: "off" },
  { id: "message", label: "Message" },
] as const;

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  async function onSubmit(data: ContactFormData) {
    setFailure(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      reset();
      setSent(true);
    } catch (error) {
      setFailure(
        error instanceof Error && error.message ? error.message : "Your message was not sent. Please try again.",
      );
    }
  }

  if (sent) {
    return (
      <div role="status" className="rounded-sm border border-gold/40 bg-gold/10 p-10 text-center">
        <p className="text-3xl">Thank you.</p>
        <p className="mt-3 text-lg">We&apos;ve received your message and will be in touch shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {failure && (
        <p role="alert" className="rounded-sm border border-red-300 bg-red-50 p-4 text-red-800">
          {failure}
        </p>
      )}

      {fields.map((field) => {
        const error = errors[field.id]?.message;
        const props = {
          id: field.id,
          placeholder: field.label,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `${field.id}-error` : undefined,
          className:
            "w-full rounded-sm border border-charcoal/15 bg-transparent px-5 py-3 text-lg placeholder:text-charcoal/60 aria-invalid:border-red-600",
          ...register(field.id),
        };
        return (
          <div key={field.id}>
            <label htmlFor={field.id} className="sr-only">
              {field.label}
            </label>
            {field.id === "message" ? (
              <textarea rows={4} {...props} />
            ) : (
              <input type={field.type} autoComplete={field.autoComplete} {...props} />
            )}
            {error && (
              <p id={`${field.id}-error`} className="mt-1 text-red-700">
                {error}
              </p>
            )}
          </div>
        );
      })}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-sm bg-[#2b2b24] px-6 py-3 text-lg font-semibold text-cream transition hover:bg-charcoal disabled:opacity-50"
      >
        {isSubmitting ? "Sending…" : "Submit"}
      </button>
    </form>
  );
}
