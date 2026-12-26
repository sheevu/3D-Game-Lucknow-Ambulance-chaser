const fs = require("node:fs");
const http = require("node:http");
http
  .createServer((req, res) => {
    if (!["/", "/index.html"].includes(req.url)) {
      res.writeHead(req.url === "/favicon.ico" ? 204 : 404).end();
      return;
    }
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    });
    res.end(fs.readFileSync(__dirname + "/index.html"));
  })
  .listen(8089, "127.0.0.1", () => console.log("http://127.0.0.1:8089/"));
