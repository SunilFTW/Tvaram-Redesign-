import { z } from "zod";
import { products } from "./products";

export const contactTopics = [
  "Product enquiry",
  "Enterprise services",
  "Partnership",
  "Careers",
  "Something else",
] as const;

export type ContactTopic = (typeof contactTopics)[number];

export const contactProductOptions = [
  "",
  ...products.map((product) => product.name),
] as const;

export const contactLimits = {
  nameMax: 80,
  emailMax: 160,
  companyMax: 120,
  messageMin: 20,
  messageMax: 4000,
} as const;

export const contactSchema = z.object({
  name: z
    .string({ error: "Enter your name." })
    .trim()
    .min(2, "Enter your name (at least 2 characters).")
    .max(contactLimits.nameMax, "Keep your name under 80 characters."),
  email: z
    .string({ error: "Enter your email address." })
    .trim()
    .min(1, "Enter your email address.")
    .pipe(
      z
        .email("Enter a valid email address, like name@company.com.")
        .max(contactLimits.emailMax, "Keep your email under 160 characters."),
    ),
  company: z
    .string()
    .trim()
    .max(contactLimits.companyMax, "Keep the company name under 120 characters.")
    .optional()
    .default(""),
  topic: z.enum(contactTopics, { error: "Choose a topic from the list." }),
  product: z
    .enum(contactProductOptions, { error: "Choose a product from the list." })
    .optional()
    .default(""),
  message: z
    .string({ error: "Tell us what you are working on." })
    .trim()
    .min(
      contactLimits.messageMin,
      "Add a little more detail — at least 20 characters.",
    )
    .max(
      contactLimits.messageMax,
      "Keep the message under 4,000 characters.",
    ),
  // Honeypot: real visitors never see or fill this field.
  website: z.string().max(200).optional().default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactPayload = z.output<typeof contactSchema>;

export const contactFieldNames = [
  "name",
  "email",
  "company",
  "topic",
  "product",
  "message",
  "website",
] as const;

export type ContactFieldName = (typeof contactFieldNames)[number];

export type ContactFieldErrors = Partial<Record<ContactFieldName, string>>;

/** Reduce zod's nested errors to the first message for each known field. */
export function toContactFieldErrors(error: z.ZodError): ContactFieldErrors {
  const flat = z.flattenError(error).fieldErrors as Record<
    string,
    string[] | undefined
  >;
  const result: ContactFieldErrors = {};

  for (const field of contactFieldNames) {
    const first = flat[field]?.[0];
    if (first) result[field] = first;
  }

  return result;
}

export type ContactSuccess = {
  ok: true;
  to: string;
  subject: string;
  body: string;
  mailto: string;
};

export type ContactFailure = {
  ok: false;
  error: string;
  fieldErrors?: ContactFieldErrors;
};

export type ContactResponse = ContactSuccess | ContactFailure;
