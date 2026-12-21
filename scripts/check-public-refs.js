const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SRC_DIR = path.join(ROOT, "src");
const PUBLIC_DIR = path.join(ROOT, "public");
const BASE_PATH = "Software_Engineer_Portfolio";

// import.meta.env.BASE_URL}<path> — the capture stops at `${` for dynamic
// template tails (e.g. `talking_portrait/profile_dark_${language}.mp4`), so a
// captured prefix is valid when some real file under public/ extends it.
const BASE_URL_PATTERN = /import\.meta\.env\.BASE_URL\}([\w./%-]*)/g;

// Quoted literals that look like asset paths — covers href/src/data/content
// attributes in HTML and string literals in the inline bootstrap script.
const ASSET_LITERAL_PATTERN =
  /["']([^"']*[\w%-]+\.(?:webp|png|jpe?g|svg|mp4|webm|vtt|pdf|json|xml|ico|txt))["']/g;

const SKIP_PREFIXES = ["src/", "data:", "mailto:", "tel:", "#"];

function getFiles(dir, matcher, files = []) {
  if (!fs.existsSync(dir)) return files;

  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, item.name);
    if (item.isDirectory()) {
      getFiles(fullPath, matcher, files);
    } else if (item.isFile() && matcher.test(item.name)) {
      files.push(fullPath);
    }
  }
  return files;
}

function getPublicPaths(dir = PUBLIC_DIR, prefix = "", paths = []) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${item.name}` : item.name;
    if (item.isDirectory()) {
      getPublicPaths(path.join(dir, item.name), rel, paths);
    } else {
      paths.push(rel);
    }
  }
  return paths;
}

// "https://host/Software_Engineer_Portfolio/x.webp", "/x.webp", "./x.webp" → "x.webp"
function normalizeRef(ref) {
  let p = ref.trim();
  try {
    if (/^https?:\/\//.test(p)) p = new URL(p).pathname;
  } catch {
    return null;
  }
  p = p.replace(/^\.?\//, "");
  if (p.startsWith(`${BASE_PATH}/`)) p = p.slice(BASE_PATH.length + 1);
  if (!p || SKIP_PREFIXES.some((s) => p.startsWith(s))) return null;
  return p;
}

const HAS_FILE_EXTENSION = /\.[a-z0-9]{1,5}$/i;

// Prefix matching exists solely for BASE_URL captures truncated mid-token
// at `${` (e.g. `profile_dark_${language}.mp4` → `profile_dark_`) — those
// never carry a final extension. Any ref that DOES end in an extension is
// a complete filename and must match exactly, or `cv.pdf.bak` would pass
// for `cv.pdf` (external audit REV-007).
function existsOrHasExtension(publicSet, ref) {
  if (publicSet.has(ref)) return true;
  if (HAS_FILE_EXTENSION.test(ref)) return false;
  return [...publicSet].some((p) => p.startsWith(ref));
}

function main() {
  const publicSet = new Set(getPublicPaths());
  const missing = [];

  // 1. import.meta.env.BASE_URL references in src/
  for (const file of getFiles(SRC_DIR, /\.jsx?$/)) {
    const content = fs.readFileSync(file, "utf-8");
    let match;
    BASE_URL_PATTERN.lastIndex = 0;
    while ((match = BASE_URL_PATTERN.exec(content)) !== null) {
      const ref = match[1];
      if (!ref) continue;
      if (!existsOrHasExtension(publicSet, ref)) {
        missing.push({
          file: path.relative(ROOT, file),
          ref: `\${import.meta.env.BASE_URL}${ref}`,
        });
      }
    }
  }

  // 2. Asset literals in index.html and public/*.html
  const htmlFiles = [path.join(ROOT, "index.html")].concat(
    getFiles(PUBLIC_DIR, /\.html$/)
  );
  for (const file of htmlFiles) {
    const content = fs.readFileSync(file, "utf-8");
    let match;
    ASSET_LITERAL_PATTERN.lastIndex = 0;
    while ((match = ASSET_LITERAL_PATTERN.exec(content)) !== null) {
      const ref = normalizeRef(match[1]);
      if (!ref) continue;
      if (!existsOrHasExtension(publicSet, ref)) {
        missing.push({ file: path.relative(ROOT, file), ref: match[1] });
      }
    }
  }

  // 3. manifest.json icon srcs
  const manifestPath = path.join(PUBLIC_DIR, "manifest.json");
  if (fs.existsSync(manifestPath)) {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
    for (const icon of manifest.icons || []) {
      const ref = normalizeRef(icon.src || "");
      if (ref && !existsOrHasExtension(publicSet, ref)) {
        missing.push({ file: "public/manifest.json", ref: icon.src });
      }
    }
  }

  // 4. robots.txt Sitemap URL
  const robotsPath = path.join(PUBLIC_DIR, "robots.txt");
  if (fs.existsSync(robotsPath)) {
    const robots = fs.readFileSync(robotsPath, "utf-8");
    const sitemapLine = robots.match(/^Sitemap:\s*(\S+)/m);
    if (sitemapLine) {
      const ref = normalizeRef(sitemapLine[1]);
      if (ref && !existsOrHasExtension(publicSet, ref)) {
        missing.push({ file: "public/robots.txt", ref: sitemapLine[1] });
      }
    }
  }

  if (missing.length === 0) {
    console.log(
      `All public/ asset references resolve (${publicSet.size} files scanned).`
    );
    return;
  }

  console.error("[check:assets] Dangling references to public/ assets:");
  for (const { file, ref } of missing) {
    console.error(`  - ${file}: ${ref}`);
  }
  process.exit(1);
}

main();
