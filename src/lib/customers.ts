// Shared validation + types for the customer API.

export interface CustomerInput {
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  notes?: string | null;
}

export interface ValidationResult {
  data?: CustomerInput;
  error?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validate and normalize a request body into a CustomerInput.
 * `partial` allows omitting required fields (used for PATCH-like updates),
 * but any field that IS present is still validated.
 */
export function parseCustomer(body: unknown, partial = false): ValidationResult {
  if (typeof body !== "object" || body === null) {
    return { error: "Request body must be a JSON object" };
  }

  const b = body as Record<string, unknown>;
  const out: CustomerInput = {} as CustomerInput;

  // name
  if (b.name !== undefined) {
    if (typeof b.name !== "string" || !b.name.trim()) {
      return { error: "name must be a non-empty string" };
    }
    out.name = b.name.trim();
  } else if (!partial) {
    return { error: "name is required" };
  }

  // email
  if (b.email !== undefined) {
    if (typeof b.email !== "string" || !EMAIL_RE.test(b.email.trim())) {
      return { error: "email must be a valid email address" };
    }
    out.email = b.email.trim().toLowerCase();
  } else if (!partial) {
    return { error: "email is required" };
  }

  // optional string fields
  for (const field of ["phone", "company", "notes"] as const) {
    if (b[field] !== undefined) {
      if (b[field] === null || b[field] === "") {
        out[field] = null;
      } else if (typeof b[field] === "string") {
        out[field] = (b[field] as string).trim();
      } else {
        return { error: `${field} must be a string or null` };
      }
    }
  }

  return { data: out };
}
