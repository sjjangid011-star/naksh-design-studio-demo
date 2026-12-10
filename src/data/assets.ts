import { withBasePath } from "@/lib/siteConfig";

export interface ImageVariant {
  src: string;
  width: number;
  height: number;
  blurDataURL: string;
}

export interface ArtDirectedAsset {
  alt: string;
  isPlaceholder?: boolean;
  placeholderNote?: string;
  desktop: ImageVariant;
  mobile: ImageVariant;
}

export interface SingleAsset {
  alt: string;
  isPlaceholder?: boolean;
  placeholderNote?: string;
  src: string;
  width: number;
  height: number;
  blurDataURL: string;
}

export const ASSETS = {
  heroLiving: {
    alt: "Finished Indian 3BHK apartment living and dining room with grey linen sofa, teak coffee table, walnut TV console, and pale Kota stone floor in soft daylight",
    isPlaceholder: false,
    desktop: {
      src: withBasePath("/images/hero/living-desktop.avif"),
      width: 1360,
      height: 765,
      blurDataURL:
        "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADwAQCdASoQAAkABIByJZQAAn/7MEC+nmAA/mFmLs5yoLNHf7lS+NFx//F2pwFdB5zzueo924rL76H2xNJBifnEh6WYAA==",
    },
    mobile: {
      src: withBasePath("/images/hero/living-mobile.avif"),
      width: 828,
      height: 1035,
      blurDataURL:
        "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAABwAwCdASoQABQAPyV6tFGuJ6UisAgBwCSJZwAAK2U45vnLM1AA7/1hBJn8TbYX19H/ZciqLJHKds6xYJLg/7VQ2cmHBux/Smsw6GziLozZDwA4AAA=",
    },
  },
  walkthrough01: {
    alt: "Entrance foyer with solid teak front door, built-in walnut shoe bench, slim console, and pale Kota stone floor",
    isPlaceholder: false,
    desktop: {
      src: withBasePath("/images/walkthrough/01-entrance-desktop.avif"),
      width: 1200,
      height: 900,
      blurDataURL:
        "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAAAwAgCdASoQAAwABIByJZQCdAEYG9NkqbFFAAD2qpwSJlsLv18RtI6TSeqzavO2zaqSvnmXlpkvBaZKBQaf8t/EiPYkUGAA",
    },
    mobile: {
      src: withBasePath("/images/walkthrough/01-entrance-mobile.avif"),
      width: 720,
      height: 900,
      blurDataURL:
        "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAADQAwCdASoQABQAPyV6tFGuJ6UisAgBwCSJZQCdAA7xz0ieFoZ6bgAA/ZjqdJdLwyB52zpqLt7vVGieG3EdOY6h0qrYAz5rjJEfe/OyhzY8XVask1/+BFF03rU0dE20AAA=",
    },
  },
  walkthrough02: {
    alt: "Open living and dining space with sofa seating, teak dining table, cane chairs, and sheer cotton balcony curtains",
    isPlaceholder: false,
    desktop: {
      src: withBasePath("/images/walkthrough/02-living-desktop.avif"),
      width: 1200,
      height: 900,
      blurDataURL:
        "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAACwAQCdASoQAAwABIByJZQAAh05FyAAAN5dBR0npAcK5i3Jw6FHgweLpYBxHxOlPlyw80re0AAwAPnp0RdwdIoN5Na/XZAA",
    },
    mobile: {
      src: withBasePath("/images/walkthrough/02-living-mobile.avif"),
      width: 720,
      height: 900,
      blurDataURL:
        "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAABwAwCdASoQABQAPyV6tFGuJ6UisAgBwCSJZwAAK2U45vnLM1AA7/1hBJn8TbYX19H/ZciqLJHKds6xYJLg/7VQ2cmHBux/Smsw6GziLozZDwA4AAA=",
    },
  },
  walkthrough03: {
    alt: "Compact wall-mounted pooja mandir unit with white marble back panel, warm teak frame, and wooden jaali side detail",
    isPlaceholder: false,
    desktop: {
      src: withBasePath("/images/walkthrough/03-pooja-desktop.avif"),
      width: 1200,
      height: 900,
      blurDataURL:
        "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADQAQCdASoQAAwABIByJYwCdADwxYNFoAD+5/SQ6PabJVZYyxy5kPVAi1iBPSTH1N0lQqUiwDS2AW4gAAA=",
    },
    mobile: {
      src: withBasePath("/images/walkthrough/03-pooja-mobile.avif"),
      width: 720,
      height: 900,
      blurDataURL:
        "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAAAQBACdASoQABQAPyV6tFGuJ6UisAgBwCSJQBOmUABsJTWDF3LhA0SPAAD+AHoODhQaFBsK1guYRQorPdYgjQVLAT6xFea/O6g1Fe3mvzi5IM+SbgmZ1oYzMrPv9NPZ48sQAA==",
    },
  },
  walkthrough04: {
    alt: "Modular kitchen with matte off-white upper cabinets, walnut lower drawers, quartz counter, hob, and chimney",
    isPlaceholder: false,
    desktop: {
      src: withBasePath("/images/walkthrough/04-kitchen-desktop.avif"),
      width: 1200,
      height: 900,
      blurDataURL:
        "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAAAQAgCdASoQAAwABIByJZQC7AC6z+HLzBqAAP3U1Z4DLe2j8S70M/dRERkmAnFU2/lHVQMjHtJoCof/uGCEaBb4qy2F4dAA",
    },
    mobile: {
      src: withBasePath("/images/walkthrough/04-kitchen-mobile.avif"),
      width: 720,
      height: 900,
      blurDataURL:
        "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAABwAwCdASoQABQAPyV6tFGuJ6UisAgBwCSJZQAAH2/tmObYwgAA26YpCJa8hdCngoAfm8yLj6ip4qEPfCH3qfbUW2K1Dw9NhQBaMgwc9YXlq6O3KkC6WCUT6PEUMagAAAA=",
    },
  },
  walkthrough05: {
    alt: "Master bedroom with full-height matte off-white and walnut wardrobe, linen headboard, and layered warm lighting",
    isPlaceholder: false,
    desktop: {
      src: withBasePath("/images/walkthrough/05-bedroom-desktop.avif"),
      width: 1200,
      height: 900,
      blurDataURL:
        "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAAAwAgCdASoQAAwABIByJYwCdAEXWCJLxnmgwAD+qcTBIF+q0DoKXPPGjWGQRImnT47WGO7YWR64CAYlmbYPd7fwcCItkhmtnySwAA==",
    },
    mobile: {
      src: withBasePath("/images/walkthrough/05-bedroom-mobile.avif"),
      width: 720,
      height: 900,
      blurDataURL:
        "data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAACwAwCdASoQABQAPyV6tVIuJ6UisAgBwCSJZwAAMvOAnL42A5GmgADNmfIR8DLpoPlcuWWbMn5kl5NyzR5FC6wOr46bJjOm5tQolELESss+QStrHA821x94EzkAAA==",
    },
  },
  walkthrough06: {
    alt: "Finished apartment corridor and dining alcove looking out toward natural daylight at the balcony doors",
    isPlaceholder: false,
    desktop: {
      src: withBasePath("/images/walkthrough/06-overview-desktop.avif"),
      width: 1200,
      height: 900,
      blurDataURL:
        "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAACwAQCdASoQAAwABIByJYwCdACjPQGwAPHb2anFYAV5swuLkEDpodUrSbhVm8YRhy7cZTN1Ez+niTXygAA=",
    },
    mobile: {
      src: withBasePath("/images/walkthrough/06-overview-mobile.avif"),
      width: 720,
      height: 900,
      blurDataURL:
        "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAADwAwCdASoQABQAPyV8tVIuJ6UisAgBwCSJZQCuHB2ElDZaWaRGRnIAAK5SY3hruVD5gA4k+SNa8rn3evM0KnRUFVe69LKWYCsFzO5xHn7eLTHdeLBqGM1imqiifgAA",
    },
  },
  project01: {
    alt: "2BHK apartment concept visualisation showing compact dining banquette and walnut storage cabinetry",
    isPlaceholder: false,
    desktop: {
      src: withBasePath("/images/projects/01-2bhk-desktop.avif"),
      width: 1200,
      height: 800,
      blurDataURL:
        "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADwAQCdASoQAAsABIByJYwCdADGaGHmnQAA/pGY4tcjytjxHlX+177kLqxYzM4Sz01o9pTb3L0IAA==",
    },
    mobile: {
      src: withBasePath("/images/projects/01-2bhk-mobile.avif"),
      width: 780,
      height: 975,
      blurDataURL:
        "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADwAwCdASoQABQAPyV6tFGuJ6UisAgBwCSJYwCsACFajq7DPiQLmQTAAP3KUCzCKUX7JQdViwc3HhafcaGBLhjeUxEblbdl+k7pkv7qtI9AAA==",
    },
  },
  project02: {
    alt: "3BHK apartment concept visualisation with open living-dining layout and walnut joinery",
    isPlaceholder: false,
    desktop: {
      src: withBasePath("/images/projects/02-3bhk-desktop.avif"),
      width: 1200,
      height: 800,
      blurDataURL:
        "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADQAQCdASoQAAsABIByJZQAAeYCFpKLQAD946QukW8kvKAGpEskKA1NhhpS386FFHXI28G3qcAgvcp2rMGcBoLe/SRnSXk+AAA=",
    },
    mobile: {
      src: withBasePath("/images/projects/02-3bhk-mobile.avif"),
      width: 780,
      height: 975,
      blurDataURL:
        "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAABwAwCdASoQABQAPyV6tFGuJ6UisAgBwCSJZwAAK2U45vnLM1AA7/1hBJn8TbYX19H/ZciqLJHKds6xYJLg/7VQ2cmHBux/Smsw6GziLozZDwA4AAA=",
    },
  },
  project03: {
    alt: "Independent villa living space concept visualisation opening onto a shaded veranda",
    isPlaceholder: false,
    desktop: {
      src: withBasePath("/images/projects/03-villa-desktop.avif"),
      width: 1200,
      height: 800,
      blurDataURL:
        "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADQAQCdASoQAAsABIByJQBOgBSECL+CgAD4A+qpMfExybpIKJ+J8D6yiHjSNLnTwYz3QHOmSFOucHm/TXQofoNk3cnUecAAAAA=",
    },
    mobile: {
      src: withBasePath("/images/projects/03-villa-mobile.avif"),
      width: 780,
      height: 975,
      blurDataURL:
        "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAACQAwCdASoQABQAPyV6tFGuJ6UisAgBwCSJQBOgA9ioCyQuUL+gAMqplqkNTC0dO8xWEgkZBxa0Wt4tzoDOCqlqA4+8KyM4wLMJEv7MjltPWpFDINdCj8h9gSc0AAAA",
    },
  },
  project04: {
    alt: "Home office study conversion concept visualisation with wall-to-wall walnut desk and closed overhead cabinetry",
    isPlaceholder: false,
    desktop: {
      src: withBasePath("/images/projects/04-study-desktop.avif"),
      width: 1200,
      height: 800,
      blurDataURL:
        "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAAAwAgCdASoQAAsABIByJQBOgCLIBeiIs8oWAADOAetAfJW+aqoKtejYidl5LudozYvgLkGXkNz1THnDa6lRNrVEu6rgWQwAAAA=",
    },
    mobile: {
      src: withBasePath("/images/projects/04-study-mobile.avif"),
      width: 780,
      height: 975,
      blurDataURL:
        "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAADwAwCdASoQABQAPyV6tFGuJ6UisAgBwCSJYwC7ABTHLVEnwhTHpwFYAP5lkoqLjfOtH9sEUJZem/+aMu/3wRgxI7w3hKKmY4WMTZnYD6GXD/9P7yBszZSdymMBcqdYAAA=",
    },
  },
  service2d: {
    alt: "Clean 2D architectural floor plan technical line drawing on matte off-white paper",
    isPlaceholder: false as boolean,
    src: withBasePath("/images/services/2d-plan.avif"),
    width: 1200,
    height: 900,
    blurDataURL:
      "data:image/webp;base64,UklGRjAAAABXRUJQVlA4ICQAAABwAQCdASoQAAwABIByJZ1/2AGIAAD+8Eoi40MJBjxS2+EAAAA=",
  },
  service3d: {
    alt: "Photorealistic 3D interior render view matching the apartment floor plan",
    isPlaceholder: false as boolean,
    src: withBasePath("/images/services/3d-view.avif"),
    width: 1200,
    height: 900,
    blurDataURL:
      "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAACwAQCdASoQAAwABIByJZQAAh05FyAAAN5dBR0npAcK5i3Jw6FHgweLpYBxHxOlPlyw80re0AAwAPnp0RdwdIoN5Na/XZAA",
  },
  serviceConstruction: {
    alt: "Apartment interior during finishing stage of construction with newly installed cabinetry and protected stone floors",
    isPlaceholder: false,
    src: withBasePath("/images/services/construction.avif"),
    width: 1200,
    height: 900,
    blurDataURL:
      "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADQAQCdASoQAAwABIByJYwCdACl938kAAD9+/v3u6wakAfa1ZnIt+PClb8SB3eNnOLCPBnK/3QonEsmcs+IYUH6+yYZS5y6oAA=",
  },
  aboutStudio: {
    alt: "Architectural design studio worktable with timber veneer samples, Kota stone tiles, and rolled drawings",
    isPlaceholder: false,
    src: withBasePath("/images/about/studio.avif"),
    width: 1440,
    height: 810,
    blurDataURL:
      "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADQAQCdASoQAAkABIByJYwCdADpx8BEAAD4yDN8jkfk9TYvq3115icu3WQALsSb/Z+96JhKEeHBaoMzYL485wDw49RdawCJAAA=",
  },
} satisfies Record<string, ArtDirectedAsset | SingleAsset>;

export type AssetKey = keyof typeof ASSETS;
