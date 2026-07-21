import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const demoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const workspaceRoot = path.dirname(demoRoot);
const frontendRoot = path.join(workspaceRoot, "CheatTech", "cheattech-fe");
const sourceTemplateRoot = path.join(frontendRoot, "src", "templates", "crimson-atelier");
const sourceAssetRoot = path.join(frontendRoot, "public", "templates", "crimson-atelier");

const requiredSources = [
  path.join(sourceTemplateRoot, "renderer.tsx"),
  path.join(sourceTemplateRoot, "styles.module.css"),
  path.join(sourceTemplateRoot, "default-content.ts"),
  sourceAssetRoot,
];

for (const source of requiredSources) {
  if (!fs.existsSync(source)) {
    throw new Error(`Source CheatTech tidak ditemukan: ${source}`);
  }
}

const componentTarget = path.join(demoRoot, "components", "crimson-atelier");
const contentTarget = path.join(demoRoot, "content");
const assetTarget = path.join(demoRoot, "public", "templates", "crimson-atelier");

fs.mkdirSync(componentTarget, { recursive: true });
fs.mkdirSync(contentTarget, { recursive: true });
fs.mkdirSync(assetTarget, { recursive: true });

const sourceAssets = new Set(fs.readdirSync(sourceAssetRoot));
for (const targetAsset of fs.readdirSync(assetTarget)) {
  if (!sourceAssets.has(targetAsset)) {
    fs.rmSync(path.join(assetTarget, targetAsset));
  }
}

const renderer = fs
  .readFileSync(path.join(sourceTemplateRoot, "renderer.tsx"), "utf8")
  .replace(
    'import type { PortfolioContent } from "@/lib/portfolio";',
    'import type { PortfolioContent } from "@/content/types";'
  );
const defaultContent = fs
  .readFileSync(path.join(sourceTemplateRoot, "default-content.ts"), "utf8")
  .replace(
    'import type { PortfolioContent } from "@/lib/portfolio";',
    'import type { PortfolioContent } from "@/content/types";'
  );

fs.writeFileSync(path.join(componentTarget, "renderer.tsx"), renderer);
fs.copyFileSync(
  path.join(sourceTemplateRoot, "styles.module.css"),
  path.join(componentTarget, "styles.module.css")
);
fs.writeFileSync(path.join(contentTarget, "default-content.ts"), defaultContent);

for (const asset of sourceAssets) {
  fs.copyFileSync(path.join(sourceAssetRoot, asset), path.join(assetTarget, asset));
}

console.log("Crimson Atelier demo berhasil disinkronkan dari renderer CheatTech.");
