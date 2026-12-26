"use client";

import { RequestForm, type FieldSpec } from "@/components/sections/shop/request-form";
import { bulkOrderSchema } from "@/lib/validations/order";

const fields: FieldSpec[] = [
  { name: "company", label: "Company", autoComplete: "organization" },
  { name: "name", label: "Your name", autoComplete: "name" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "quantity", label: "Number of bottles", type: "number" },
  { name: "message", label: "Anything else (optional)", type: "textarea" },
];

export function BulkOrderForm() {
  return (
    <RequestForm
      schema={bulkOrderSchema}
      fields={fields}
      endpoint="/api/bulk-order"
      submitLabel="Send bulk enquiry"
      success="Thank you. Our seller team will contact you about your order."
    />
  );
}
