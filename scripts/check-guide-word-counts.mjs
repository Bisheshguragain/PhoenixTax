import { companiesHouseGuides } from "../client/src/lib/guides.ts";

let failed = false;
for (const guide of companiesHouseGuides) {
  const text = guide.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.checklist ?? [])]).join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  console.log(`${guide.slug}: ${words} words`);
  if (words < 1500) failed = true;
}

if (failed) process.exitCode = 1;
