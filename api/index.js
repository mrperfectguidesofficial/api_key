const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();

const IGNORE = new Set([
  "api", "node_modules", ".git", ".vercel", ".next",
  "public", "dist", "build", "assets"
]);

function listFolders() {
  if (!fs.existsSync(ROOT)) return [];
  return fs.readdirSync(ROOT, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name)
    .filter(name => !IGNORE.has(name) && !name.startsWith(".") && !name.startsWith("_"))
    .sort((a, b) => a.localeCompare(b));
}

function numericSort(a, b) {
  const na = parseInt(a, 10);
  const nb = parseInt(b, 10);
  if (isNaN(na) || isNaN(nb)) return a.localeCompare(b);
  return na - nb;
}

function loadFolder(folder) {
  const folderPath = path.join(ROOT, folder);
  if (!fs.existsSync(folderPath)) return [];

  const files = fs.readdirSync(folderPath)
    .filter(f => f.endsWith(".json") && !f.startsWith("_"))
    .sort(numericSort);

  const apis = [];
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(folderPath, file), "utf8");
      const content = JSON.parse(raw);
      if (Array.isArray(content)) apis.push(...content);
      else apis.push(content);
    } catch (err) {
      console.warn(`Skipping ${folder}/${file}: ${err.message}`);
    }
  }
  return apis;
}

function displayName(folder) {
  const metaPath = path.join(ROOT, folder, "_meta.json");
  if (fs.existsSync(metaPath)) {
    try {
      const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
      if (meta && meta.name) return meta.name;
    } catch {}
  }
  return folder
    .split(/[-_]/)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function respond(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "no-cache");
  res.end(JSON.stringify(data, null, 2));
}

module.exports = function handler(req, res) {
  const api = (req.query && req.query.api ? req.query.api : "all").toString().toLowerCase();

  try {
    if (api === "all") {
      const folders = listFolders();
      const categories = [];
      let totalApis = 0;

      for (const folder of folders) {
        const apis = loadFolder(folder);
        if (apis.length > 0) {
          categories.push({
            slug: folder,
            name: displayName(folder),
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

    const folders = listFolders();
    const folder = folders.find(f => f.toLowerCase() === api);

    if (!folder) {
      return respond(res, 404, {
        error: "Category not found",
        requested: api,
        available: folders
      });
    }

    const apis = loadFolder(folder);
    return respond(res, 200, {
      slug: folder,
      name: displayName(folder),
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
