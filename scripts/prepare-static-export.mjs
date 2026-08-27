import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const outputDirectory = join(process.cwd(), "out");
const deploymentDirectory = join(process.cwd(), "dist");

if (!existsSync(outputDirectory)) {
  throw new Error("Next.js static export directory 'out' was not created.");
}

rmSync(deploymentDirectory, { recursive: true, force: true });
cpSync(outputDirectory, deploymentDirectory, { recursive: true });

for (const [segment, legacyPrefix] of [["accountant-in", "accountant-in-"], ["contabil-in", "contabil-in-"]]) {
  const sourceDirectory = join(deploymentDirectory, segment);
  if (!existsSync(sourceDirectory)) continue;

  for (const slug of readdirSync(sourceDirectory)) {
    const source = join(sourceDirectory, slug);
    const legacyPath = join(deploymentDirectory, `${legacyPrefix}${slug}`);
    if (!existsSync(legacyPath)) {
      mkdirSync(legacyPath, { recursive: true });
      cpSync(source, legacyPath, { recursive: true });
    }
  }
}

console.log("Static deployment output prepared in dist/");
