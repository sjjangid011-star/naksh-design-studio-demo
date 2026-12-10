import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const rootDir = process.cwd();
const apiDir = path.join(rootDir, "src", "app", "api");
const nextTypesDir = path.join(rootDir, ".next", "types");
const nextDevTypesDir = path.join(rootDir, ".next", "dev", "types");
const backupRoot = fs.mkdtempSync(path.join(os.tmpdir(), "nds-static-api-"));
const backupApiDir = path.join(backupRoot, "api");

let movedApi = false;

function restoreApiDir() {
  if (movedApi && fs.existsSync(backupApiDir) && !fs.existsSync(apiDir)) {
    fs.cpSync(backupApiDir, apiDir, { recursive: true });
    fs.rmSync(backupRoot, { recursive: true, force: true });
    movedApi = false;
  } else if (fs.existsSync(backupRoot)) {
    fs.rmSync(backupRoot, { recursive: true, force: true });
  }
}

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    restoreApiDir();
    process.exit(1);
  });
}

const env = {
  ...process.env,
  GITHUB_PAGES: "true",
  NEXT_PUBLIC_STATIC_EXPORT: "true",
  NEXT_PUBLIC_BASE_PATH:
    process.env.NEXT_PUBLIC_BASE_PATH ?? "/naksh-design-studio-demo",
  NEXT_PUBLIC_SITE_URL:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://sjjangid011-star.github.io/naksh-design-studio-demo",
};

function runNodeScript(scriptPath, args = []) {
  const result = spawnSync(process.execPath, [scriptPath, ...args], {
    cwd: rootDir,
    env,
    stdio: "inherit",
  });
  if (result.status !== 0) {
    throw new Error(`${scriptPath} exited with code ${result.status}`);
  }
}

try {
  // Static export does not support POST Route Handlers (src/app/api/contact);
  // temporarily stash src/app/api outside the project and restore in finally.
  if (fs.existsSync(apiDir)) {
    fs.cpSync(apiDir, backupApiDir, { recursive: true });
    fs.rmSync(apiDir, { recursive: true, force: true });
    movedApi = true;
  }

  for (const dir of [nextTypesDir, nextDevTypesDir]) {
    if (fs.existsSync(dir)) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }

  runNodeScript(path.join(rootDir, "scripts", "check-placeholders.mjs"));
  runNodeScript(
    path.join(rootDir, "node_modules", "next", "dist", "bin", "next"),
    ["build"]
  );
} finally {
  restoreApiDir();
}
