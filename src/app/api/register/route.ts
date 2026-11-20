import { NextResponse } from "next/server";
import nodemailer, { type Transporter } from "nodemailer";
import { DEFAULT_REGISTRATION_TO, LIMITS, normalizeAge, normalizePhone, validate, type RegistrationInput } from "@/lib/registration";

// Module 1.2: custom enquiry form. Validates, rate-limits, and emails each
// registration to the client (REGISTRATION_TO, default farhan@averroes.edu.bd). Mail setup follows sondipon-server's mailer
// (SMTP via nodemailer). Without SMTP_HOST it only logs (local development).

export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

let transporter: Transporter | null = null;
function getTransporter() {
  if (!process.env.SMTP_HOST) return null;
  transporter ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: (process.env.SMTP_SECURE ?? "true") === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  return transporter;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "server" }, { status: 400 });
  }

  // Bots fill every field; people never see this one.
  if (clean(body.company, 100)) return NextResponse.json({ ok: true });

  const input: RegistrationInput = {
    guardianName: clean(body.guardianName, LIMITS.guardianName),
    phone: clean(body.phone, LIMITS.phone),
    whatsappSame: body.whatsappSame === true,
    email: clean(body.email, LIMITS.email),
    childName: clean(body.childName, LIMITS.childName),
    childAge: clean(body.childAge, LIMITS.childAge),
    childClass: clean(body.childClass, LIMITS.childClass),
    medium: clean(body.medium, LIMITS.medium),
    slot: clean(body.slot, LIMITS.slot),
    levelCheck: body.levelCheck === true,
    notes: clean(body.notes, LIMITS.notes),
    consent: body.consent === true,
    lang: body.lang === "en" ? "en" : "bn",
  };

  const errors = validate(input);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const phone = normalizePhone(input.phone);
  const rows: [string, string][] = [
    ["Guardian", input.guardianName],
    ["Phone", `+88${phone}${input.whatsappSame ? " (WhatsApp)" : ""}`],
    ["Email", input.email || "-"],
    ["Student", input.childName],
    ["Age", String(normalizeAge(input.childAge))],
    ["Class", input.childClass || "-"],
    ["School medium", input.medium],
    ["Preferred slot", input.slot || "-"],
    ["Free Level Check", input.levelCheck ? "Yes" : "No"],
    ["Notes", input.notes || "-"],
    ["Form language", input.lang],
    ["Submitted", new Date().toLocaleString("en-GB", { timeZone: "Asia/Dhaka" })],
  ];

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<h2 style="font-family:sans-serif">New registration</h2><table style="font-family:sans-serif;border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#555;vertical-align:top">${k}</td><td style="padding:6px 0">${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("")}</table>`;

  const mailer = getTransporter();
  const to = process.env.REGISTRATION_TO || DEFAULT_REGISTRATION_TO;
  if (!mailer) {
    console.info("[register] SMTP not configured, registration logged only:\n" + text);
    return NextResponse.json({ ok: true });
  }

  try {
    await mailer.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to,
      replyTo: input.email || undefined,
      subject: `New registration: ${input.childName} (age ${normalizeAge(input.childAge)})`,
      text,
      html,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[register] email failed", err);
    return NextResponse.json({ ok: false, error: "server" }, { status: 502 });
  }
}
