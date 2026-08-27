import { readdir, readFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const root = join(process.cwd(), "dist");
const siteUrl = "https://www.phoenixtaxaccountancy.co.uk";

async function collectHtml(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return collectHtml(path);
    return entry.name === "index.html" ? [path] : [];
  }));
  return nested.flat();
}

function match(html, expression) {
  return html.match(expression)?.[1]?.replaceAll("&amp;", "&") ?? "";
}

function expectedPath(file) {
  const route = relative(root, file).split(sep).slice(0, -1).join("/");
  return route ? `/${route}/` : "/";
}

function expectedCanonicalPath(path) {
  const accountantMatch = path.match(/^\/accountant-in\/([^/]+)\/$/);
  if (accountantMatch) return `/accountant-in-${accountantMatch[1]}/`;
  const contabilMatch = path.match(/^\/contabil-in\/([^/]+)\/$/);
  if (contabilMatch) return `/contabil-in-${contabilMatch[1]}/`;
  return path;
}

const files = await collectHtml(root);
const pages = await Promise.all(files.map(async (file) => {
  const html = await readFile(file, "utf8");
  const title = match(html, /<title>([\s\S]*?)<\/title>/i);
  const description = match(html, /<meta[^>]+name="description"[^>]+content="([^"]*)"[^>]*>/i) || match(html, /<meta[^>]+content="([^"]*)"[^>]+name="description"[^>]*>/i);
  const canonical = match(html, /<link[^>]+rel="canonical"[^>]+href="([^"]*)"[^>]*>/i) || match(html, /<link[^>]+href="([^"]*)"[^>]+rel="canonical"[^>]*>/i);
  const robots = match(html, /<meta[^>]+name="robots"[^>]+content="([^"]*)"[^>]*>/i) || match(html, /<meta[^>]+content="([^"]*)"[^>]+name="robots"[^>]*>/i);
  const path = expectedPath(file);
  return { path, title, titleLength: title.length, description, descriptionLength: description.length, canonical, expectedCanonical: `${siteUrl}${expectedCanonicalPath(path)}`, robots, noindex: /noindex/i.test(robots) };
}));

const indexable = pages.filter((page) => !page.noindex && !page.path.includes("/_not-found/"));
const canonicalIndexable = [...new Map(indexable.map((page) => [page.canonical || page.path, page])).values()];
const duplicates = (field) => Object.entries(indexable.reduce((all, page) => {
  const value = page[field];
  if (value) (all[value] ??= []).push(page.path);
  return all;
}, {})).filter(([, paths]) => paths.length > 1).map(([value, paths]) => ({ value, paths }));

const report = {
  totalHtmlPages: pages.length,
  indexablePages: indexable.length,
  missingTitle: indexable.filter((page) => !page.title).map((page) => page.path),
  missingDescription: indexable.filter((page) => !page.description).map((page) => page.path),
  missingCanonical: indexable.filter((page) => !page.canonical).map((page) => page.path),
  titleLengthRisks: indexable.filter((page) => page.titleLength < 25 || page.titleLength > 65).map((page) => ({ path: page.path, length: page.titleLength, title: page.title })),
  descriptionLengthRisks: indexable.filter((page) => page.descriptionLength < 110 || page.descriptionLength > 165).map((page) => ({ path: page.path, length: page.descriptionLength, description: page.description })),
  canonicalMismatches: indexable.filter((page) => page.canonical && page.canonical !== page.expectedCanonical).map((page) => ({ path: page.path, canonical: page.canonical, expected: page.expectedCanonical })),
  duplicateTitles: Object.entries(canonicalIndexable.reduce((all, page) => {
    const value = page.title;
    if (value) (all[value] ??= []).push(page.path);
    return all;
  }, {})).filter(([, paths]) => paths.length > 1).map(([value, paths]) => ({ value, paths })),
  duplicateDescriptions: Object.entries(canonicalIndexable.reduce((all, page) => {
    const value = page.description;
    if (value) (all[value] ??= []).push(page.path);
    return all;
  }, {})).filter(([, paths]) => paths.length > 1).map(([value, paths]) => ({ value, paths })),
};

console.log(JSON.stringify(report, null, 2));
