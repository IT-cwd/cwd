import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
const types = {
  html: "text/html; charset=utf-8",
  js: "text/javascript",
  css: "text/css",
  jpg: "image/jpeg",
  png: "image/png",
  svg: "image/svg+xml",
  json: "application/json",
  woff2: "font/woff2",
};
createServer(async (req, res) => {
  const { pathname: p } = new URL(req.url, "http://localhost");
  try {
    const file = p.endsWith("/") ? p + "index.html" : p;
    const body = await readFile("./dist" + file);
    res.setHeader(
      "Content-Type",
      types[file.split(".").pop()] || "application/octet-stream",
    );
    res.end(body);
  } catch (e) {
    if (e.code === "EISDIR") {
      res.writeHead(301, { Location: p + "/" }).end();
      return;
    }
    res.writeHead(404).end("Page not found");
  }
}).listen(process.env.PORT || 5173, "127.0.0.1", function () {
  console.log(
    "Clear Water Dynamics is running at http://127.0.0.1:" +
      this.address().port +
      "/",
  );
  console.log("Keep this terminal open. Press Ctrl+C to stop the server.");
});
