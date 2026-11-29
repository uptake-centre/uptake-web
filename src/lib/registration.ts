// Shared registration rules, used by the form (instant feedback) and the API
// route (the real check). Error values are keys into dict.form.errors.

export type RegistrationInput = {
  guardianName: string;
  phone: string;
  whatsappSame: boolean;
  email: string;
  childName: string;
  childAge: string;
  childClass: string;
  medium: string;
  slot: string;
  levelCheck: boolean;
  notes: string;
  consent: boolean;
  lang: string;
  company?: string; // honeypot, must stay empty
};

export type FieldError = "required" | "phone" | "email" | "age" | "consent";
export type Errors = Partial<Record<keyof RegistrationInput, FieldError>>;

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

/** Accepts Bangla digits, spaces, dashes and +88 prefix; returns 01XXXXXXXXX or "". */
export function normalizePhone(raw: string) {
  const ascii = raw.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
  let digits = ascii.replace(/\D/g, "");
  if (digits.startsWith("880")) digits = digits.slice(2);
  return /^01[3-9]\d{8}$/.test(digits) ? digits : "";
}

export function normalizeAge(raw: string) {
  const ascii = raw.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
  const n = Number.parseInt(ascii, 10);
  return Number.isFinite(n) ? n : NaN;
}

export function validate(input: RegistrationInput): Errors {
  const e: Errors = {};
  if (!input.guardianName.trim()) e.guardianName = "required";
  if (!input.phone.trim()) e.phone = "required";
  else if (!normalizePhone(input.phone)) e.phone = "phone";
  if (input.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.email.trim())) e.email = "email";
  if (!input.childName.trim()) e.childName = "required";
  if (!input.childAge.trim()) e.childAge = "required";
  else {
    const age = normalizeAge(input.childAge);
    if (!(age >= 7 && age <= 16)) e.childAge = "age";
  }
  if (!input.medium) e.medium = "required";
  if (!input.consent) e.consent = "consent";
  return e;
}

export const LIMITS = {
  guardianName: 80,
  phone: 20,
  email: 120,
  childName: 80,
  childAge: 4,
  childClass: 40,
  medium: 40,
  slot: 40,
  notes: 1000,
} as const;

/** Where registrations are emailed. REGISTRATION_TO overrides it. */
export const DEFAULT_REGISTRATION_TO = "farhan@averroes.edu.bd";
