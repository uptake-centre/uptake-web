// Site-wide settings read from env, with the client's placeholder values as defaults.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://uptakecentre.com";
export const PHONE = process.env.NEXT_PUBLIC_PHONE || "8801342882211";
export const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || "8801342882211";
export const FACEBOOK_URL = process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/uptakelearningcentre";
export const BRAND = "Uptake Learning Centre";

/** Registration happens on the client's Google Form (our own form needs SMTP first). */
export const REGISTER_URL = process.env.NEXT_PUBLIC_REGISTER_URL || "https://forms.gle/hac7jc6RfeJNQXEPA";

/** YouTube video ids. Empty until the client sends the videos. */
export const VIDEOS = {
  sampleClass: "",
  teachers: ["", ""],
};

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export function telLink() {
  return `tel:+${PHONE}`;
}

/** Local format, e.g. 01342-882211. */
function local(n: string) {
  const d = n.replace(/^880/, "0");
  return d.length === 11 ? `${d.slice(0, 5)}-${d.slice(5)}` : `+${n}`;
}

export function displayPhone() {
  return local(PHONE);
}

export function displayWhatsApp() {
  return local(WHATSAPP);
}
