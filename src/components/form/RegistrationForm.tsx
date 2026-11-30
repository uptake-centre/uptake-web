"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { CheckCircleIcon, SpinnerGapIcon, WarningCircleIcon, WhatsappLogoIcon } from "@phosphor-icons/react";
import type { Dict, Lang } from "@/content";
import { waLink } from "@/lib/site";
import { LIMITS, validate, type Errors, type RegistrationInput } from "@/lib/registration";

type F = Dict["form"];

const EMPTY: RegistrationInput = {
  guardianName: "",
  phone: "",
  whatsappSame: true,
  email: "",
  childName: "",
  childAge: "",
  childClass: "",
  medium: "",
  slot: "",
  levelCheck: true,
  notes: "",
  consent: false,
  lang: "bn",
  company: "",
};

const inputCls =
  "w-full rounded-field border border-line bg-surface px-4 py-3 text-base text-ink placeholder:text-ink-mute/80 transition-colors hover:border-ink-mute focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/20 aria-[invalid=true]:border-danger";

function Field({
  id,
  label,
  optional,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="font-medium text-ink">
        {label}
        {optional ? <span className="ml-1.5 text-sm font-normal text-ink-mute">({optional})</span> : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="text-sm text-ink-mute">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="flex items-center gap-1.5 text-sm font-medium text-danger">
          <WarningCircleIcon weight="fill" className="size-4 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function RegistrationForm({
  f,
  slots,
  lang,
  waMessage,
}: {
  f: F;
  slots: string[];
  lang: Lang;
  waMessage: string;
}) {
  const [values, setValues] = useState<RegistrationInput>({ ...EMPTY, lang });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverError, setServerError] = useState<"server" | "rate">("server");
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof RegistrationInput>(key: K, value: RegistrationInput[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched) setErrors(validate(next));
  };

  const err = (key: keyof RegistrationInput) => (errors[key] ? f.errors[errors[key]!] : undefined);
  const aria = (key: keyof RegistrationInput, hasHint = false) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${key}-error` : hasHint ? `${key}-hint` : undefined,
  });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("done");
        window.scrollTo({ top: 0 });
        return;
      }
      if (data.errors) setErrors(data.errors);
      setServerError(res.status === 429 ? "rate" : "server");
      setStatus("error");
    } catch {
      setServerError("server");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-panel border border-line bg-surface p-8 md:p-12">
        <CheckCircleIcon weight="fill" className="size-14 text-accent" />
        <h2 className="mt-5 font-display text-2xl font-semibold text-ink md:text-3xl">{f.success.title}</h2>
        <p className="lead mt-3">{f.success.body}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={waLink(waMessage)} target="_blank" rel="noopener" className="btn btn-primary">
            <WhatsappLogoIcon weight="fill" className="size-5" />
            {f.success.whatsapp}
          </a>
          <Link href={`/${lang}`} className="btn btn-secondary">
            {f.success.home}
          </Link>
        </div>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative rounded-panel border border-line bg-surface p-6 md:p-10">
      {/* Honeypot: hidden from people and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={(e) => set("company", e.target.value)} />
      </div>

      <fieldset className="grid gap-5">
        <legend className="mb-5 font-display text-lg font-semibold text-ink">{f.sections.guardian}</legend>
        <Field id="guardianName" label={f.fields.guardianName} error={err("guardianName")}>
          <input id="guardianName" name="guardianName" autoComplete="name" maxLength={LIMITS.guardianName} className={inputCls} value={values.guardianName} onChange={(e) => set("guardianName", e.target.value)} {...aria("guardianName")} />
        </Field>
        <Field id="phone" label={f.fields.phone} hint={f.fields.phoneHint} error={err("phone")}>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={LIMITS.phone} placeholder="01XXXXXXXXX" className={inputCls} value={values.phone} onChange={(e) => set("phone", e.target.value)} {...aria("phone", true)} />
        </Field>
        <label className="flex items-center gap-3 text-ink-soft">
          <input type="checkbox" name="whatsappSame" className="size-5 accent-[var(--accent)]" checked={values.whatsappSame} onChange={(e) => set("whatsappSame", e.target.checked)} />
          {f.fields.whatsappSame}
        </label>
        <Field id="email" label={f.fields.email} optional={f.fields.optional} error={err("email")}>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={LIMITS.email} className={inputCls} value={values.email} onChange={(e) => set("email", e.target.value)} {...aria("email")} />
        </Field>
      </fieldset>

      <fieldset className="mt-10 grid gap-5 border-t border-line pt-8">
        <legend className="sr-only">{f.sections.child}</legend>
        <p aria-hidden className="font-display text-lg font-semibold text-ink">{f.sections.child}</p>
        <Field id="childName" label={f.fields.childName} error={err("childName")}>
          <input id="childName" name="childName" maxLength={LIMITS.childName} className={inputCls} value={values.childName} onChange={(e) => set("childName", e.target.value)} {...aria("childName")} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="childAge" label={f.fields.childAge} error={err("childAge")}>
            <input id="childAge" name="childAge" inputMode="numeric" maxLength={LIMITS.childAge} placeholder="6-12" className={inputCls} value={values.childAge} onChange={(e) => set("childAge", e.target.value)} {...aria("childAge")} />
          </Field>
          <Field id="childClass" label={f.fields.childClass} optional={f.fields.optional}>
            <input id="childClass" name="childClass" maxLength={LIMITS.childClass} className={inputCls} value={values.childClass} onChange={(e) => set("childClass", e.target.value)} />
          </Field>
        </div>
        <Field id="medium" label={f.fields.medium} error={err("medium")}>
          <select id="medium" name="medium" className={inputCls} value={values.medium} onChange={(e) => set("medium", e.target.value)} {...aria("medium")}>
            <option value="">{f.select}</option>
            {f.mediumOptions.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </Field>
      </fieldset>

      <fieldset className="mt-10 grid gap-5 border-t border-line pt-8">
        <legend className="sr-only">{f.sections.preference}</legend>
        <p aria-hidden className="font-display text-lg font-semibold text-ink">{f.sections.preference}</p>
        <div className="grid gap-2">
          <span id="slot-label" className="font-medium text-ink">
            {f.fields.slot}
          </span>
          <div role="radiogroup" aria-labelledby="slot-label" className="flex flex-wrap gap-2">
            {[...slots, f.slotUnsure].map((s) => {
              const active = values.slot === s;
              return (
                <label
                  key={s}
                  className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent ${
                    active ? "border-accent bg-accent-soft text-accent-ink" : "border-line text-ink-soft hover:border-ink-mute"
                  }`}
                >
                  <input type="radio" name="slot" value={s} checked={active} onChange={() => set("slot", s)} className="sr-only" />
                  {s}
                </label>
              );
            })}
          </div>
        </div>
        <label className="flex items-center gap-3 text-ink">
          <input type="checkbox" name="levelCheck" className="size-5 accent-[var(--accent)]" checked={values.levelCheck} onChange={(e) => set("levelCheck", e.target.checked)} />
          {f.fields.levelCheck}
        </label>
        <Field id="notes" label={f.fields.notes} optional={f.fields.optional} hint={f.fields.notesHint}>
          <textarea id="notes" name="notes" rows={3} maxLength={LIMITS.notes} className={inputCls} value={values.notes} onChange={(e) => set("notes", e.target.value)} aria-describedby="notes-hint" />
        </Field>
        <div className="grid gap-2">
          <label className="flex items-start gap-3 text-ink">
            <input type="checkbox" name="consent" className="mt-1 size-5 shrink-0 accent-[var(--accent)]" checked={values.consent} onChange={(e) => set("consent", e.target.checked)} {...aria("consent")} />
            {f.fields.consent}
          </label>
          {err("consent") ? (
            <p id="consent-error" className="flex items-center gap-1.5 text-sm font-medium text-danger">
              <WarningCircleIcon weight="fill" className="size-4 shrink-0" />
              {err("consent")}
            </p>
          ) : null}
        </div>
      </fieldset>

      {status === "error" ? (
        <p role="alert" className="mt-8 flex items-start gap-2 rounded-field bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
          <WarningCircleIcon weight="fill" className="mt-0.5 size-4 shrink-0" />
          {f.errors[serverError]}
        </p>
      ) : null}

      <button type="submit" disabled={sending} className="btn btn-primary mt-8 w-full disabled:opacity-70 sm:w-auto">
        {sending ? <SpinnerGapIcon className="size-5 animate-spin" /> : null}
        {sending ? f.submitting : f.submit}
      </button>
    </form>
  );
}
