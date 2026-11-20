// Site-wide settings read from env, with the client's placeholder values as defaults.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://uptakecentre.com";
export const PHONE = process.env.NEXT_PUBLIC_PHONE || "8801975430682";
export const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || "8801314773322";
export const FACEBOOK_URL = process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/uptakelearningcentre";
export const BRAND = "Uptakecentre";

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

export function displayPhone() {
  return `+${PHONE}`;
}

export function displayWhatsApp() {
  return `+${WHATSAPP}`;
}
