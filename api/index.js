const fs = require("fs");
const path = require("path");

const IGNORE = new Set([
  "api", "node_modules", ".git", ".vercel", ".next", ".cache",
  "public", "dist", "build", "assets"
]);

function hasOurFolders(dir) {
  if (!fs.existsSync(dir)) return false;
  try {
    const items = fs.readdirSync(dir, { withFileTypes: true });
    return items.some(e => {
      if (!e.isDirectory()) return false;
      if (IGNORE.has(e.name)) return false;
      if (e.name.startsWith(".")) return false;
      try {
        const sub = fs.readdirSync(path.join(dir, e.name));
        return sub.some(f => f.endsWith(".json"));
      } catch { return false; }
    });
  } catch { return false; }
}

function getRoot() {
  const candidates = [
    path.join(__dirname, ".."),
    process.cwd()
  ];
  for (const c of candidates) {
    if (hasOurFolders(c)) return c;
  }
  return process.cwd();
}

function listCategories(root) {
  if (!fs.existsSync(root)) return [];
  return fs.readdirSync(root, { withFileTypes: true })
    .filter(e => e.isDirectory())
    .map(e => e.name)
    .filter(name => !IGNORE.has(name) && !name.startsWith("."))
    .filter(name => {
      try {
        const files = fs.readdirSync(path.join(root, name));
        return files.some(f => f.endsWith(".json"));
      } catch { return false; }
    })
    .sort();
}

function sortNumeric(a, b) {
  const na = parseInt(a, 10);
  const nb = parseInt(b, 10);
  if (isNaN(na) || isNaN(nb)) return a.localeCompare(b);
  return na - nb;
}

function loadCategory(root, slug) {
  const folder = path.join(root, slug);
  if (!fs.existsSync(folder)) return [];
  const files = fs.readdirSync(folder)
    .filter(f => f.endsWith(".json") && !f.startsWith("_"))
    .sort(sortNumeric);
  const apis = [];
  for (const file of files) {
    try {
      const content = JSON.parse(fs.readFileSync(path.join(folder, file), "utf8"));
      if (Array.isArray(content)) apis.push(...content);
      else apis.push(content);
    } catch (err) {
      console.warn(`Skipping ${slug}/${file}: ${err.message}`);
    }
  }
  return apis;
}

function displayName(root, slug) {
  const metaPath = path.join(root, slug, "_meta.json");
  if (fs.existsSync(metaPath)) {
    try {
      const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
      if (meta && meta.name) return meta.name;
    } catch {}
  }
  return slug.split(/[-_]/)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function respond(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Cache-Control", "public, max-age=300");
  res.end(JSON.stringify(data, null, 2));
}

function parseQuery(url) {
  try {
    const u = new URL(url || "/", "http://localhost");
    const q = {};
    u.searchParams.forEach((v, k) => { q[k] = v; });
    return q;
  } catch { return {}; }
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
    return respond(res, 405, {
      error: "Method not allowed",
      allowed: ["GET", "OPTIONS"]
    });
  }

  try {
    const root = getRoot();
    const query = req.query || parseQuery(req.url);
    const api = (query.api ? query.api : "all").toString().toLowerCase();

    if (api === "all") {
      const slugs = listCategories(root);
      const categories = [];
      let totalApis = 0;
      for (const slug of slugs) {
        const apis = loadCategory(root, slug);
        if (apis.length > 0) {
          categories.push({
            slug,
            name: displayName(root, slug),
            count: apis.length,
            apis
          });
          totalApis += apis.length;
        }
      }
      return respond(res, 200, {
        generatedAt: new Date().toISOString(),
        totalApis,
        totalCategories: categories.length,
        categories
      });
    }

    if (api === "index" || api === "list") {
      const slugs = listCategories(root);
      const categories = slugs.map(slug => ({
        slug,
        name: displayName(root, slug),
        count: loadCategory(root, slug).length
      })).filter(c => c.count > 0);
      return respond(res, 200, {
        generatedAt: new Date().toISOString(),
        totalCategories: categories.length,
        categories
      });
    }

    const slugs = listCategories(root);
    const found = slugs.find(s => s.toLowerCase() === api);
    if (!found) {
      return respond(res, 404, {
        error: "Category not found",
        requested: api,
        available: slugs
      });
    }

    const apis = loadCategory(root, found);
    return respond(res, 200, {
      slug: found,
      name: displayName(root, found),
      count: apis.length,
      apis
    });

  } catch (err) {
    return respond(res, 500, {
      error: "Server error",
      message: err.message
    });
  }
};