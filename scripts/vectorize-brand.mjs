import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import potrace from "potrace";

const SOURCES = [
  {
    name: "naksh-wordmark",
    input:
      "C:/Users/sjjan/.gemini/antigravity/brain/651cfb10-0828-41b0-a3f8-3f31a2dc7a42/.user_uploaded/media_1796570121067_01a30a27.png",
    scale: 16,
    padPx: 8,
    gammaPow: 0.56,
    blur: 1.25,
    threshold: 174,
    turdSize: 2,
    alphaMax: 1.15,
    optTolerance: 0.25,
  },
  {
    name: "naksh-wordmark-short",
    input:
      "C:/Users/sjjan/.gemini/antigravity/brain/651cfb10-0828-41b0-a3f8-3f31a2dc7a42/.user_uploaded/media_1796570121067_5fe07eb4.png",
    scale: 16,
    padPx: 8,
    gammaPow: 0.56,
    blur: 1.3,
    threshold: 174,
    turdSize: 2,
    alphaMax: 1.15,
    optTolerance: 0.25,
  },
  {
    name: "naksh-n",
    input:
      "C:/Users/sjjan/.gemini/antigravity/brain/651cfb10-0828-41b0-a3f8-3f31a2dc7a42/.user_uploaded/media_1796570121067_969ee4f3.png",
    scale: 16,
    padPx: 10,
    gammaPow: 0.58,
    blur: 2.4,
    threshold: 165,
    turdSize: 2,
    alphaMax: 1.15,
    optTolerance: 0.25,
  },
];

const outBrandDir = path.join(process.cwd(), "public", "brand");
const scratchDir =
  "C:/Users/sjjan/.gemini/antigravity/brain/08451ea5-fcca-4900-90d9-13a529b69700/scratch";
fs.mkdirSync(outBrandDir, { recursive: true });
fs.mkdirSync(scratchDir, { recursive: true });

function traceBuffer(buf, opts) {
  return new Promise((resolve, reject) => {
    potrace.trace(buf, opts, (err, svg) => {
      if (err) reject(err);
      else resolve(svg);
    });
  });
}

for (const item of SOURCES) {
  // Pad source PNG transparently and trace the alpha channel at 16x with hairline-preserving gamma boost
  const rawAlpha = await sharp(item.input)
    .ensureAlpha()
    .extend({
      top: item.padPx,
      bottom: item.padPx,
      left: item.padPx,
      right: item.padPx,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .extractChannel("alpha")
    .raw()
    .toBuffer({ resolveWithObject: true });

  const boosted = Buffer.alloc(rawAlpha.data.length);
  for (let i = 0; i < rawAlpha.data.length; i++) {
    const norm = rawAlpha.data[i] / 255;
    boosted[i] =
      norm === 0 ? 0 : Math.min(255, Math.round(255 * Math.pow(norm, item.gammaPow)));
  }

  const paddedGray = await sharp(boosted, {
    raw: {
      width: rawAlpha.info.width,
      height: rawAlpha.info.height,
      channels: 1,
    },
  })
    .negate()
    .resize(rawAlpha.info.width * item.scale, rawAlpha.info.height * item.scale, {
      kernel: sharp.kernel.lanczos3,
    })
    .blur(item.blur)
    .png()
    .toBuffer();

  const rawSvg = await traceBuffer(paddedGray, {
    threshold: item.threshold,
    turdSize: item.turdSize,
    alphaMax: item.alphaMax,
    optCurve: true,
    optTolerance: item.optTolerance,
    color: "#000000",
    background: "transparent",
  });

  const widthMatch = rawSvg.match(/width="([\d.]+)"/);
  const heightMatch = rawSvg.match(/height="([\d.]+)"/);
  const pathMatches = [...rawSvg.matchAll(/<path[^>]*d="([^"]+)"[^>]*\/?>/g)].map(
    (m) => m[1]
  );

  const vbW = widthMatch ? Number(widthMatch[1]) : rawAlpha.info.width * item.scale;
  const vbH = heightMatch ? Number(heightMatch[1]) : rawAlpha.info.height * item.scale;

  const cleanSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vbW} ${vbH}" fill="none" overflow="visible">\n${pathMatches
    .map((d) => `  <path d="${d}" fill="currentColor" fill-rule="evenodd"/>`)
    .join("\n")}\n</svg>\n`;

  const svgPath = path.join(outBrandDir, `${item.name}.svg`);
  fs.writeFileSync(svgPath, cleanSvg, "utf8");

  const previewSvg = cleanSvg.replace(/currentColor/g, "#161513");
  await sharp(Buffer.from(previewSvg))
    .resize(800)
    .flatten({ background: { r: 244, g: 242, b: 238 } })
    .png()
    .toFile(path.join(scratchDir, `preview-${item.name}.png`));

  console.log(`Generated ${svgPath} (${vbW}x${vbH}, paths=${pathMatches.length})`);
}

// Generate favicons and app icons from naksh-n.svg: ink (#161513) on paper (#F4F2EE) with generous padding
const nSvg = fs.readFileSync(path.join(outBrandDir, "naksh-n.svg"), "utf8");
const nInkSvg = nSvg.replace(/currentColor/g, "#161513");

const iconDir = path.join(process.cwd(), "src", "app");
const publicIconsDir = path.join(process.cwd(), "public", "brand");
fs.mkdirSync(iconDir, { recursive: true });

for (const size of [32, 180, 512]) {
  const pad = Math.round(size * 0.16);
  const innerSize = size - pad * 2;
  const glyphPng = await sharp(Buffer.from(nInkSvg))
    .resize(innerSize, innerSize, {
      fit: "contain",
      background: { r: 244, g: 242, b: 238, alpha: 1 },
    })
    .png()
    .toBuffer();

  const iconBuf = await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 244, g: 242, b: 238, alpha: 1 },
    },
  })
    .composite([{ input: glyphPng, top: pad, left: pad }])
    .png()
    .toBuffer();

  if (size === 32) {
    fs.writeFileSync(path.join(iconDir, "icon.png"), iconBuf);
    fs.writeFileSync(path.join(publicIconsDir, "icon-32.png"), iconBuf);
  } else if (size === 180) {
    fs.writeFileSync(path.join(iconDir, "apple-icon.png"), iconBuf);
    fs.writeFileSync(path.join(publicIconsDir, "icon-180.png"), iconBuf);
  } else {
    fs.writeFileSync(path.join(publicIconsDir, "icon-512.png"), iconBuf);
  }
}

console.log("Generated favicons at 32, 180, and 512px.");
