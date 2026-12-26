// The live server. It works like react-router-serve and adds one thing: a program that asks
// for Markdown gets the Markdown copy of a page at the page's own address.
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import compression from "compression";
import express from "express";
import morgan from "morgan";
import { markdownFile, wantsMarkdown } from "./server/markdownAccept.mjs";

// React picks its production or development code from this when it is first loaded.
process.env.NODE_ENV ??= "production";
const { createRequestHandler } = await import("@react-router/express");
const build = await import(pathToFileURL(join(process.cwd(), "build/server/index.js")).href);
const client = join(process.cwd(), "build/client");

const app = express();
app.disable("x-powered-by");
app.use(compression());

app.use((req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  const file = markdownFile(req.path, build.routes);
  if (!file || !wantsMarkdown(req, res)) return next();
  // Some caches do not read Vary, so nothing may keep this answer for the next visitor.
  const { setHeader } = res;
  res.setHeader = (name, value) => setHeader.call(res, name, name.toLowerCase() === "cache-control" ? "private, no-cache" : value);
  res.set("Cache-Control", "private, no-cache").set("Link", `<https://blazium.app/${file === "index.md" ? "" : file.slice(0, -3)}>; rel="canonical"`);
  req.url = req.originalUrl = `/${file}`; // The request handler reads the second one.
  next();
});

app.use("/assets", express.static(join(client, "assets"), { immutable: true, maxAge: "1y" }));
app.use(express.static(client));
app.use("/.well-known", express.static(join(client, ".well-known")));
app.use(morgan("tiny"));
app.all("/{*splat}", createRequestHandler({ build, mode: process.env.NODE_ENV }));

const port = Number(process.env.PORT) || 3000;
const server = app.listen(port, process.env.HOST, error => {
  if (error) throw error;
  console.log(`[blazium.app] http://localhost:${port}`);
});
for (const signal of ["SIGTERM", "SIGINT"]) process.once(signal, () => server.close());
