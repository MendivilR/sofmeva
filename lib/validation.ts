import { z } from "zod";

export function contactSchema(slugs: readonly string[]) {
  return z.object({
    name: z.string().trim().min(2).max(80).regex(/^[^\r\n]+$/),
    email: z.string().trim().pipe(z.email()),
    company: z.string().trim().max(120).optional(),
    inquiry_type: z.enum(["project", "job", "other"]),
    services: z.array(z.string().refine(value => slugs.includes(value))),
    message: z.string().trim().min(20).max(5000),
    locale: z.enum(["en", "es"]),
    website: z.string().optional(),
    renderedAt: z.string(),
  });
}

export type ContactInput = z.infer<ReturnType<typeof contactSchema>>;
export const fields = ["name", "email", "company", "inquiry_type", "services", "message"] as const;
export type Field = (typeof fields)[number];
export type Errors = Partial<Record<Field, "required" | "email" | "short" | "name" | "long" | "services">>;
export type ContactResult = { status: "success" | "error" | "rateLimited"; fieldErrors?: Errors };

export function fieldErrors(error: z.ZodError): Errors {
  const errors: Errors = {};
  for (const issue of error.issues) {
    const field = fields.find(key => key === issue.path[0]);
    if (!field || errors[field]) continue;
    if (field === "services") errors[field] = "services";
    else if (field === "email") errors[field] = "email";
    else if (field === "name") errors[field] = "name";
    else if (issue.code === "too_big") errors[field] = "long";
    else if (field === "message") errors[field] = "short";
    else errors[field] = "required";
  }
  return errors;
}
