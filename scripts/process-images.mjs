import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ARTIFACT_DIR =
  "C:/Users/sjjan/.gemini/antigravity/brain/651cfb10-0828-41b0-a3f8-3f31a2dc7a42";
const OUT_DIR = path.join(process.cwd(), "public", "images");
const SCRATCH_DIR = path.join(ARTIFACT_DIR, "scratch");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(SCRATCH_DIR, { recursive: true });

async function exportPair(srcPath, relBase, width, height, maxBytes, position = "centre") {
  const fullBase = path.join(OUT_DIR, relBase);
  fs.mkdirSync(path.dirname(fullBase), { recursive: true });

  // Try AVIF qualities descending until under maxBytes
  let avifBuf = null;
  for (const q of [62, 54, 46, 38, 32]) {
    const candidate = await sharp(srcPath)
      .resize(width, height, { fit: "cover", position })
      .avif({ quality: q, effort: 5 })
      .toBuffer();
    avifBuf = candidate;
    if (candidate.byteLength <= maxBytes) break;
  }

  let webpBuf = null;
  for (const q of [80, 72, 64, 56, 48]) {
    const candidate = await sharp(srcPath)
      .resize(width, height, { fit: "cover", position })
      .webp({ quality: q })
      .toBuffer();
    webpBuf = candidate;
    if (candidate.byteLength <= maxBytes) break;
  }

  fs.writeFileSync(`${fullBase}.avif`, avifBuf);
  fs.writeFileSync(`${fullBase}.webp`, webpBuf);

  const blurBuf = await sharp(srcPath)
    .resize(16, Math.max(8, Math.round((16 * height) / width)), {
      fit: "cover",
      position,
    })
    .webp({ quality: 25 })
    .toBuffer();

  const blurDataURL = `data:image/webp;base64,${blurBuf.toString("base64")}`;

  console.log(
    `${relBase}: ${width}x${height} | AVIF=${Math.round(avifBuf.byteLength / 1024)}KB | WebP=${Math.round(webpBuf.byteLength / 1024)}KB`
  );

  return {
    src: `/images/${relBase}.avif`,
    width,
    height,
    blurDataURL,
  };
}

// 1. Clean technical 2D architectural CAD plan SVG matching our 3BHK layout (no readable text, matte #F4F2EE paper)
function buildArchitectural2dPlanSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
  <rect width="1200" height="900" fill="#F4F2EE"/>
  <!-- Subtle architectural drawing grid border -->
  <rect x="44" y="44" width="1112" height="812" fill="none" stroke="#D5D1C7" stroke-width="1.5"/>
  <!-- Dimension guide ticks along outer perimeter (no text) -->
  <g stroke="#9D988E" stroke-width="1">
    <line x1="150" y1="90" x2="1050" y2="90"/>
    <line x1="150" y1="82" x2="150" y2="98"/>
    <line x1="420" y1="82" x2="420" y2="98"/>
    <line x1="780" y1="82" x2="780" y2="98"/>
    <line x1="1050" y1="82" x2="1050" y2="98"/>
    <line x1="104" y1="130" x2="104" y2="770"/>
    <line x1="96" y1="130" x2="112" y2="130"/>
    <line x1="96" y1="450" x2="112" y2="450"/>
    <line x1="96" y1="770" x2="112" y2="770"/>
  </g>
  <!-- Double-line exterior masonry walls -->
  <g fill="#E9E6DF" stroke="#161513" stroke-width="3">
    <!-- North wall (Master & Kitchen) -->
    <rect x="150" y="130" width="900" height="18"/>
    <!-- West wall (Kitchen & Entrance) -->
    <rect x="150" y="130" width="18" height="640"/>
    <!-- East wall (Bedroom, Pooja, Dining) -->
    <rect x="1032" y="130" width="18" height="380"/>
    <!-- South balcony slab & parapet -->
    <rect x="150" y="756" width="900" height="14"/>
  </g>
  <!-- Glazing & balcony sliding door tracks -->
  <g fill="none" stroke="#161513" stroke-width="1.75">
    <rect x="420" y="704" width="630" height="52" stroke="#9D988E" stroke-width="1.25"/>
    <line x1="420" y1="704" x2="1050" y2="704" stroke="#161513" stroke-width="2.5"/>
    <line x1="560" y1="704" x2="880" y2="704" stroke="#5E5B54" stroke-width="6"/>
    <!-- East window in Bedroom -->
    <line x1="1041" y1="190" x2="1041" y2="330" stroke="#5E5B54" stroke-width="6"/>
  </g>
  <!-- Internal structural walls -->
  <g fill="#E9E6DF" stroke="#161513" stroke-width="2.5">
    <!-- Vertical divider Kitchen/Entrance vs Living/Master -->
    <rect x="408" y="148" width="14" height="295"/>
    <rect x="408" y="545" width="14" height="159"/>
    <!-- Kitchen / Entrance horizontal partition -->
    <rect x="168" y="455" width="175" height="14"/>
    <!-- Living / Master horizontal partition -->
    <rect x="422" y="410" width="275" height="14"/>
    <rect x="780" y="410" width="252" height="14"/>
    <!-- Pooja niche divider -->
    <rect x="780" y="295" width="14" height="115"/>
  </g>
  <!-- Door swing arcs -->
  <g fill="none" stroke="#5E5B54" stroke-width="1.25">
    <!-- Main entrance door (West wall) -->
    <line x1="168" y1="620" x2="245" y2="620" stroke="#161513" stroke-width="2.2"/>
    <path d="M 245 620 A 77 77 0 0 1 168 697" stroke-dasharray="4 3"/>
    <!-- Kitchen entry -->
    <line x1="343" y1="455" x2="343" y2="390" stroke="#161513" stroke-width="2"/>
    <path d="M 343 390 A 65 65 0 0 1 408 455" stroke-dasharray="4 3"/>
    <!-- Bedroom door -->
    <line x1="697" y1="410" x2="697" y2="335" stroke="#161513" stroke-width="2"/>
    <path d="M 697 335 A 75 75 0 0 1 772 410" stroke-dasharray="4 3"/>
  </g>
  <!-- Furniture CAD linework -->
  <g fill="none" stroke="#161513" stroke-width="1.6">
    <!-- Entrance shoe bench & console -->
    <rect x="174" y="476" width="52" height="124"/>
    <rect x="372" y="558" width="32" height="115"/>
    <!-- Kitchen parallel counters, hob, sink -->
    <rect x="168" y="148" width="56" height="290"/>
    <rect x="178" y="235" width="36" height="62"/>
    <circle cx="196" cy="252" r="7"/>
    <circle cx="196" cy="280" r="7"/>
    <rect x="352" y="148" width="56" height="260"/>
    <rect x="362" y="210" width="36" height="58"/>
    <!-- Living room sofa, coffee table, TV console -->
    <rect x="468" y="595" width="210" height="78"/>
    <rect x="474" y="655" width="198" height="18"/>
    <rect x="520" y="505" width="105" height="54"/>
    <rect x="485" y="428" width="175" height="36"/>
    <!-- Dining table & 4 chairs -->
    <rect x="815" y="505" width="145" height="82"/>
    <rect x="838" y="480" width="34" height="22"/>
    <rect x="902" y="480" width="34" height="22"/>
    <rect x="838" y="590" width="34" height="22"/>
    <rect x="902" y="590" width="34" height="22"/>
    <!-- Pooja unit plinth -->
    <rect x="975" y="315" width="52" height="86"/>
    <!-- Master bedroom bed, side tables, wardrobe -->
    <rect x="422" y="148" width="54" height="240"/>
    <line x1="449" y1="148" x2="449" y2="388" stroke="#5E5B54" stroke-dasharray="6 4"/>
    <rect x="595" y="152" width="160" height="175"/>
    <rect x="610" y="162" width="60" height="34"/>
    <rect x="680" y="162" width="60" height="34"/>
    <rect x="550" y="152" width="38" height="38"/>
    <rect x="762" y="152" width="38" height="38"/>
  </g>
</svg>`;
}

const results = {};

// Hero
results.heroDesktop = await exportPair(
  path.join(ARTIFACT_DIR, "hero_living_desktop_v2_1796571061104.jpg"),
  "hero/living-desktop",
  1360,
  765,
  190 * 1024
);
results.heroMobile = await exportPair(
  path.join(ARTIFACT_DIR, "hero_living_mobile_1796571094105.jpg"),
  "hero/living-mobile",
  828,
  1035,
  86 * 1024
);

// Walkthrough 1..6 (desktop 4:3, mobile 4:5)
const wtSpecs = [
  {
    key: "walkthrough01",
    base: "01-entrance",
    desktopSrc: "wt_01_entrance_4x3_1796571309955.jpg",
    mobileSrc: "wt_01_entrance_3x4_1796571442819.jpg",
  },
  {
    key: "walkthrough02",
    base: "02-living",
    desktopSrc: "wt_02_living_4x3_1796571326448.jpg",
    mobileSrc: "hero_living_mobile_1796571094105.jpg",
  },
  {
    key: "walkthrough03",
    base: "03-pooja",
    desktopSrc: "wt_03_pooja_4x3_1796571349564.jpg",
    mobileSrc: "wt_03_pooja_4x3_1796571349564.jpg",
  },
  {
    key: "walkthrough04",
    base: "04-kitchen",
    desktopSrc: "wt_04_kitchen_4x3_1796571183472.jpg",
    mobileSrc: "wt_04_kitchen_4x3_1796571183472.jpg",
  },
  {
    key: "walkthrough05",
    base: "05-bedroom",
    desktopSrc: "wt_05_bedroom_4x3_1796571196219.jpg",
    mobileSrc: "wt_05_bedroom_4x3_1796571196219.jpg",
  },
  {
    key: "walkthrough06",
    base: "06-overview",
    desktopSrc: "wt_06_overview_4x3_1796571209076.jpg",
    mobileSrc: "wt_06_overview_4x3_1796571209076.jpg",
  },
];

for (const w of wtSpecs) {
  results[w.key] = {
    desktop: await exportPair(
      path.join(ARTIFACT_DIR, w.desktopSrc),
      `walkthrough/${w.base}-desktop`,
      1200,
      900,
      125 * 1024
    ),
    mobile: await exportPair(
      path.join(ARTIFACT_DIR, w.mobileSrc),
      `walkthrough/${w.base}-mobile`,
      720,
      900,
      110 * 1024
    ),
  };
}

// Project 02 (3BHK Apartment) from verified 3BHK imagery
results.project02Desktop = await exportPair(
  path.join(ARTIFACT_DIR, "wt_02_living_4x3_1796571326448.jpg"),
  "projects/02-3bhk-desktop",
  1200,
  800,
  125 * 1024
);
results.project02Mobile = await exportPair(
  path.join(ARTIFACT_DIR, "hero_living_mobile_1796571094105.jpg"),
  "projects/02-3bhk-mobile",
  780,
  975,
  115 * 1024
);

// Services 2D plan (CAD vector -> raster) + 3D view
const planPngPath = path.join(SCRATCH_DIR, "2d-plan-cad.png");
await sharp(Buffer.from(buildArchitectural2dPlanSvg()))
  .png()
  .toFile(planPngPath);

results.service2d = await exportPair(
  planPngPath,
  "services/2d-plan",
  1200,
  900,
  125 * 1024
);
results.service3d = await exportPair(
  path.join(ARTIFACT_DIR, "wt_02_living_4x3_1796571326448.jpg"),
  "services/3d-view",
  1200,
  900,
  125 * 1024
);

// OG image (1200x630): wordmark on paper beside living photo
const ogDir = path.join(OUT_DIR, "og");
fs.mkdirSync(ogDir, { recursive: true });
const wordmarkSvgRaw = fs.readFileSync(
  path.join(process.cwd(), "public", "brand", "naksh-wordmark.svg"),
  "utf8"
);
const wordmarkInk = wordmarkSvgRaw.replace(/currentColor/g, "#161513");
const wmBuffer = await sharp(Buffer.from(wordmarkInk))
  .resize(480) // 40% of 1200px width per Section 3.5!
  .png()
  .toBuffer();
const wmMeta = await sharp(wmBuffer).metadata();

const rightPhoto = await sharp(
  path.join(ARTIFACT_DIR, "hero_living_desktop_v2_1796571061104.jpg")
)
  .resize(600, 630, { fit: "cover" })
  .png()
  .toBuffer();

await sharp({
  create: {
    width: 1200,
    height: 630,
    channels: 4,
    background: { r: 244, g: 242, b: 238, alpha: 1 },
  },
})
  .composite([
    { input: rightPhoto, left: 600, top: 0 },
    {
      input: wmBuffer,
      left: Math.round((600 - (wmMeta.width || 480)) / 2),
      top: Math.round((630 - (wmMeta.height || 147)) / 2),
    },
  ])
  .png({ compressionLevel: 9 })
  .toFile(path.join(ogDir, "og-image.png"));

console.log("Generated OG image 1200x630.");
fs.writeFileSync(
  path.join(SCRATCH_DIR, "asset-blur-manifest.json"),
  JSON.stringify(results, null, 2)
);
