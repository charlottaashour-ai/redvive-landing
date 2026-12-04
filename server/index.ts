import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { getPageSeo, SEO_PAGES } from "../client/src/lib/seo";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);
  const staticPath = process.env.NODE_ENV === "production"
    ? path.resolve(__dirname, "public")
    : path.resolve(__dirname, "..", "dist", "public");

  for (const page of SEO_PAGES) {
    const alias = page.path.endsWith("/") ? page.path + "index.html" : page.path + ".html";
    app.get(alias, (_req, res) => res.redirect(301, page.path));
  }
  app.get(["/fi/science", "/fi/science/"], (_req, res) => res.redirect(301, "/fi/tiede"));
  app.get("/fi", (req, res, next) => req.path === "/fi" ? res.redirect(301, "/fi/") : next());
  app.get("*", (req, res, next) => {
    const page = getPageSeo(req.path);
    if (!page) return next();
    const filename = page.path === "/" ? "index.html" : page.path.endsWith("/")
      ? page.path.slice(1) + "index.html" : page.path.slice(1) + ".html";
    res.sendFile(path.join(staticPath, filename));
  });
  app.use(express.static(staticPath, { redirect: false }));
  app.use((_req, res) => res.status(404).sendFile(path.join(staticPath, "404.html")));

  const port = process.env.PORT || 3000;
  server.listen(port, () => console.log(`Server running on http://localhost:${port}/`));
}
startServer().catch(console.error);
