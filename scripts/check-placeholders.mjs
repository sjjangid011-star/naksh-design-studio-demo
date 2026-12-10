import fs from "node:fs";
import path from "node:path";

const siteEnv = process.env.SITE_ENV || "development";
const rootDir = process.cwd();

const REQUIRED_BRAND_FILES = [
  "public/brand/naksh-wordmark.svg",
  "public/brand/naksh-wordmark-short.svg",
  "public/brand/naksh-n.svg",
];

function checkBrandFiles() {
  return REQUIRED_BRAND_FILES.filter(
    (rel) => !fs.existsSync(path.join(rootDir, rel))
  );
}

function scanPlaceholdersInSource() {
  const srcDir = path.join(rootDir, "src");
  const hits = [];
  if (!fs.existsSync(srcDir)) return hits;

  const stack = [srcDir];
  while (stack.length > 0) {
    const dir = stack.pop();
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(fullPath);
      } else if (/\.(ts|tsx)$/.test(entry.name)) {
        if (entry.name === "Placeholder.tsx") continue;
        const content = fs.readFileSync(fullPath, "utf8");
        const hasHardcodedTag = /<Placeholder\b[^>]*\bactive(?:\s*=\s*\{true\})?(?=[\s>])/.test(
          content
        );
        const hasPlaceholderFlag = /isPlaceholder:\s*true\b/.test(content);
        if (hasHardcodedTag || hasPlaceholderFlag) {
          hits.push(path.relative(rootDir, fullPath));
        }
      }
    }
  }
  return hits;
}

const missingBrand = checkBrandFiles();
const placeholderHits = scanPlaceholdersInSource();

if (siteEnv === "production" && (missingBrand.length > 0 || placeholderHits.length > 0)) {
  console.error("\n[SITE_ENV=production] Build blocked because unresolved placeholders remain:");
  if (missingBrand.length > 0) {
    console.error("  Missing brand SVGs:", missingBrand.join(", "));
  }
  if (placeholderHits.length > 0) {
    console.error("  Placeholder markers found in:", placeholderHits.join(", "));
  }
  console.error("See LAUNCH_CHECKLIST.md for all items to resolve before production launch.\n");
  process.exit(1);
}

if (placeholderHits.length > 0 || missingBrand.length > 0) {
  console.log(
    `[check-placeholders] SITE_ENV=${siteEnv}: ${placeholderHits.length} file(s) contain dev placeholders; ${missingBrand.length} missing brand SVG(s).`
  );
}
