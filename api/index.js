const fs = require("fs");
const path = require("path");

const IGNORE = new Set([
  "api", "node_modules", ".git", ".vercel", ".next", ".cache",
  "public", "dist", "build", "assets"
]);

function hasOurFolders(dir) {
  if (!fs.existsSync(dir)) return false;
  try {
    return fs.readdirSync(dir, { withFileTypes: true }).some(e => {
      if (!e.isDirectory() || IGNORE.has(e.name) || e.name.startsWith(".")) return false;
      try {
        return fs.readdirSync(path.join(dir, e.name)).some(f => f.endsWith(".json"));
      } catch { return false; }
    });
  } catch { return false; }
}

function getRoot() {
  for (const c of [path.join(__dirname, ".."), process.cwd()]) {
    if (hasOurFolders(c)) return c;
  }
  return process.cwd();
}

function autoName(folder) {
  return folder.split(/[-_]/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

function getFolderMeta(root, folder) {
  const p = path.join(root, folder, "_meta.json");
  if (!fs.existsSync(p)) return {};
  try { return JSON.parse(fs.readFileSync(p, "utf8")); } catch { return {}; }
}

function displayName(root, folder) {
  const meta = getFolderMeta(root, folder);
  return meta.name || autoName(folder);
}

function resolveCategories(root) {
  return fs.readdirSync(root, { withFileTypes: true })
    .filter(e => e.isDirectory())
    .map(e => e.name)
    .filter(name => !IGNORE.has(name) && !name.startsWith("."))
    .filter(name => {
      try {
        return fs.readdirSync(path.join(root, name)).some(f => f.endsWith(".json") && f !== "_meta.json");
      } catch { return false; }
    })
    .map(folder => {
      const meta = getFolderMeta(root, folder);
      return {
        folder,
        slug: (meta.slug || folder).toLowerCase(),
        name: meta.name || autoName(folder)
      };
    })
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

function sortNumeric(a, b) {
  const na = parseInt(a, 10), nb = parseInt(b, 10);
  if (isNaN(na) || isNaN(nb)) return a.localeCompare(b);
  return na - nb;
}

function loadCategory(root, folder) {
  const dir = path.join(root, folder);
  if (!fs.existsSync(dir)) {
    return { category: autoName(folder), count: 0, apis: [] };
  }

  const files = fs.readdirSync(dir)
    .filter(f => f.endsWith(".json") && f !== "_meta.json")
    .sort(sortNumeric);

  const apis = [];
  let categoryName = null;

  for (const file of files) {
    try {
      const content = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
      if (Array.isArray(content)) {
        apis.push(...content);
      } else if (content && Array.isArray(content.apis)) {
        if (content.category && !categoryName) categoryName = content.category;
        apis.push(...content.apis);
      } else if (content && typeof content === "object" && content.name) {
        apis.push(content);
      }
    } catch (err) {
      console.warn(`Skipping ${folder}/${file}: ${err.message}`);
    }
  }

  return {
    category: categoryName || displayName(root, folder),
    count: apis.length,
    apis
  };
}

function parseSlug(req) {
  const query = req.query || {};
  if (query.slug) return String(query.slug).toLowerCase();
  if (query.api) return String(query.api).toLowerCase();

  const pathname = (req.url || "").split("?")[0].replace(/\/+$/, "");

  let match = pathname.match(/^\/api=(.+)$/);
  if (match) return decodeURIComponent(match[1]).toLowerCase();

  match = pathname.match(/^\/api\/([^\/]+)$/);
  if (match && match[1] !== "index.js" && match[1] !== "index") {
    return decodeURIComponent(match[1]).toLowerCase();
  }

  return null;
}

function respond(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  res.setHeader("Surrogate-Control", "no-store");
  res.setHeader("CDN-Cache-Control", "no-store");
  res.setHeader("Vercel-CDN-Cache-Control", "no-store");
  res.end(JSON.stringify(data, null, 2));
}

module.exports = function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.end();
    return;
  }

  if (req.method !== "GET") {
    return respond(res, 405, { error: "Method not allowed", allowed: ["GET", "OPTIONS"] });
  }

  try {
    const root = getRoot();
    const categories = resolveCategories(root);
    const slug = parseSlug(req);

    if (!slug || slug === "all") {
      const out = [];
      let totalApis = 0;
      for (const cat of categories) {
        const data = loadCategory(root, cat.folder);
        if (!data.apis.length) continue;
        out.push(data);
        totalApis += data.count;
      }
      return respond(res, 200, {
        generatedAt: new Date().toISOString(),
        totalApis,
        totalCategories: out.length,
        categories: out
      });
    }

    const match = categories.find(c => c.slug === slug);
    if (!match) {
      return respond(res, 404, {
        error: "Category not found",
        requested: slug,
        available: categories.map(c => c.slug)
      });
    }

    return respond(res, 200, loadCategory(root, match.folder));

  } catch (err) {
    return respond(res, 500, { error: "Server error", message: err.message });
  }
};