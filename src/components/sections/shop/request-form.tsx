"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";

export interface FieldSpec {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "textarea";
  autoComplete?: string;
}

/** A validated form that posts JSON and reports success only when the server confirms it. */
export function RequestForm({
  schema,
  fields,
  endpoint,
  submitLabel,
  success,
  extra,
  onSuccess,
}: {
  schema: z.ZodType<Record<string, unknown>, Record<string, unknown>>;
  fields: FieldSpec[];
  endpoint: string;
  submitLabel: string;
  success: string;
  extra?: Record<string, unknown>;
  onSuccess?: () => void;
}) {
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Record<string, unknown>>({
    // Cart items travel in `extra`; validate them together with the fields.
    resolver: (values, context, options) => zodResolver(schema)({ ...values, ...extra }, context, options),
    mode: "onTouched",
    defaultValues: Object.fromEntries(fields.map((field) => [field.name, ""])),
  });

  async function onSubmit(data: Record<string, unknown>) {
    setFailure(null);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ...extra }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      setSent(true);
      onSuccess?.();
    } catch (error) {
      setFailure(error instanceof Error && error.message ? error.message : "Your request was not sent. Please try again.");
    }
  }

  if (sent) {
    return (
      <div role="status" className="rounded-sm border border-gold/40 bg-gold/10 p-8 text-center text-xl">
        {success}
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
        const id = `${endpoint.split("/").pop()}-${field.name}`;
        const error = errors[field.name]?.message as string | undefined;
        const props = {
          id,
          autoComplete: field.autoComplete,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `${id}-error` : undefined,
          className: "w-full rounded-sm border border-charcoal/20 bg-white/50 px-4 py-2.5 text-lg text-charcoal aria-invalid:border-red-600",
          ...register(field.name),
        };
        return (
          <div key={field.name}>
            <label htmlFor={id} className="mb-1 block text-lg font-semibold">
              {field.label}
            </label>
            {field.type === "textarea" ? <textarea rows={3} {...props} /> : <input type={field.type ?? "text"} {...props} />}
            {error && (
              <p id={`${id}-error`} className="mt-1 text-red-700">
                {error}
              </p>
            )}
          </div>
        );
      })}
      <button type="submit" disabled={isSubmitting} className="w-full rounded-sm bg-[#2b2b24] px-6 py-3 text-lg font-semibold text-cream transition hover:bg-charcoal disabled:opacity-50">
        {isSubmitting ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}
