import { access, cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(projectRoot, "dist");
const args = process.argv.slice(2);
const siteUrlArgument = args.indexOf("--site-url");
let siteUrl = siteUrlArgument >= 0 ? args[siteUrlArgument + 1] : process.env.SITE_URL;

if (!siteUrl && process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  siteUrl = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
}
if (!siteUrl && process.env.VERCEL_URL) {
  siteUrl = `https://${process.env.VERCEL_URL}`;
}

if (!siteUrl) {
  throw new Error("Set SITE_URL to the permanent public HTTPS site URL, or run npm run build -- --site-url https://your-domain.example");
}

let parsedUrl;
try {
  parsedUrl = new URL(siteUrl);
} catch {
  throw new Error("SITE_URL must be a fully qualified HTTPS URL.");
}

const host = parsedUrl.hostname.toLowerCase();
if (
  parsedUrl.protocol !== "https:"
  || parsedUrl.username
  || parsedUrl.password
  || host === "localhost"
  || host === "::1"
  || /^127(?:\.\d{1,3}){3}$/.test(host)
  || /\.(?:localhost|local|test|invalid)$/.test(host)
) {
  throw new Error("SITE_URL must be a public HTTPS URL, not a local or preview address.");
}

parsedUrl.search = "";
parsedUrl.hash = "";
parsedUrl.pathname = `${parsedUrl.pathname.replace(/\/+$/, "")}/`;
siteUrl = parsedUrl.href;

const htmlPath = path.join(projectRoot, "index.html");
const scriptPath = path.join(projectRoot, "script.js");
const businessProfileSource = await readFile(scriptPath, "utf8");
const profileString = (key, fallback = "") => {
  const match = businessProfileSource.match(new RegExp(`\\b${key}\\s*:\\s*("(?:\\\\.|[^"\\\\])*")`));
  return match ? JSON.parse(match[1]) : fallback;
};
const companyName = profileString("companyName", "Company");
const brandName = profileString("brandName", companyName);
const tagline = profileString("tagline").replace(/\s*\n\s*/g, " ").trim();
const intro = profileString("intro");
const socialPreviewImage = profileString("socialPreviewImage", "images/og-cover.jpg");
const pageTitle = `${brandName} | Digital Visiting Card`;
const description = `${companyName} — ${tagline} ${intro}`.trim();
const imageUrl = new URL(socialPreviewImage, siteUrl).href;
const replaceMetaContent = (source, selector, value) => source.replace(
  new RegExp(`(<meta ${selector} content=")[^"]*(")`),
  (_match, prefix, suffix) => `${prefix}${escapeHtml(value)}${suffix}`
);
const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
})[character]);

let html = (await readFile(htmlPath, "utf8"))
  .replaceAll("__SITE_URL__", siteUrl)
  .replaceAll("__OG_IMAGE_URL__", imageUrl)
  .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(pageTitle)}</title>`);
html = replaceMetaContent(html, 'name="description"', description);
html = replaceMetaContent(html, 'property="og:site_name"', brandName);
html = replaceMetaContent(html, 'property="og:title"', pageTitle);
html = replaceMetaContent(html, 'property="og:description"', description);
html = replaceMetaContent(html, 'name="twitter:title"', pageTitle);
html = replaceMetaContent(html, 'name="twitter:description"', description);

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });
await writeFile(path.join(outputDirectory, "index.html"), html);
await cp(path.join(projectRoot, "style.css"), path.join(outputDirectory, "style.css"));
await cp(path.join(projectRoot, "script.js"), path.join(outputDirectory, "script.js"));

const sourceMarkup = `${html}\n${businessProfileSource}`;
const referencedAssets = new Set([
  "images/og-cover.jpg",
  ...[...sourceMarkup.matchAll(/(?:images|assets)\/[a-zA-Z0-9_./-]+\.(?:png|jpe?g|webp|svg)/gi)]
    .map(([match]) => match)
]);

for (const asset of referencedAssets) {
  const segments = asset.split("/");
  if (segments.some((segment) => !segment || segment === "." || segment === "..")) continue;
  const sourcePath = path.join(projectRoot, asset);
  const outputPath = path.join(outputDirectory, asset);
  try {
    await access(sourcePath);
    await mkdir(path.dirname(outputPath), { recursive: true });
    await cp(sourcePath, outputPath);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

console.log(`Built static site in dist/ for ${siteUrl}`);
