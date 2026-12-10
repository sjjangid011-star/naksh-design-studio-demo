const rawSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(
  /\/+$/,
  ""
);

export function withBasePath(assetPath: string): string {
  if (!assetPath.startsWith("/")) return assetPath;
  if (!BASE_PATH) return assetPath;
  if (assetPath === BASE_PATH || assetPath.startsWith(`${BASE_PATH}/`)) {
    return assetPath;
  }
  return `${BASE_PATH}${assetPath}`;
}

export const siteConfig = {
  brandName: "Naksh Design Studio",
  shortName: "NAKSH",
  tagline: "Interior design and construction, from drawing to handover.",
  description:
    "2D plans, 3D visuals and full interior construction for Indian homes and small commercial spaces, from drawing to handover.",
  url: rawSiteUrl,
  origin: new URL(rawSiteUrl).origin,

  SHOW_TEAM: false,
  SHOW_TESTIMONIALS: false,

  phone: {
    display: "+91 00000 00000",
    href: "tel:+910000000000",
    isPlaceholder: true,
  },
  whatsapp: {
    number: "910000000000",
    display: "+91 00000 00000",
    defaultMessage:
      "Hi Naksh Design Studio, I'd like to discuss a project. (Sent from your website)",
    isPlaceholder: true,
  },
  email: {
    value: "studio@nakshdesignstudio.example",
    href: "mailto:studio@nakshdesignstudio.example",
    isPlaceholder: true,
  },
  address: {
    line1: "Studio address to be updated",
    city: "City, State, PIN",
    isPlaceholder: true,
  },
  hours: {
    value: "Monday to Saturday, 10:00 AM – 7:00 PM",
    isPlaceholder: true,
  },
  instagram: {
    handle: "@nakshdesignstudio",
    url: "",
    isPlaceholder: true,
  },
  serviceArea: {
    value: "Service city and surrounding areas to be updated",
    isPlaceholder: true,
  },

  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as const,
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || siteConfig.whatsapp.defaultMessage);
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${text}`;
}
