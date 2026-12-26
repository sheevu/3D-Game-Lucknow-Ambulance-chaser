let fs = require("fs"),
  read = (p) => fs.readFileSync(p, "utf8");
let js = require("esbuild").buildSync({
  entryPoints: ["game.js"],
  bundle: true,
  minify: true,
  write: false,
}).outputFiles[0].text;
let h = read("shell.html");
["barlow-condensed-latin-900", "barlow-latin-700"].forEach(
  (f, i) =>
    (h = h.replace(
      "FONT" + (i + 1),
      fs
        .readFileSync(
          "node_modules/@fontsource/" +
            f.split("-latin")[0] +
            "/files/" +
            f +
            "-normal.woff2",
        )
        .toString("base64"),
    )),
);
fs.writeFileSync(
  "index.html",
  h.replace("GAME", () => js),
);
let licenses = ["three", "@fontsource/barlow", "@fontsource/barlow-condensed"]
  .map((n) => n + "\n" + read("node_modules/" + n + "/LICENSE"))
  .join("\n");
fs.appendFileSync("index.html", "\n<!--\n" + licenses + "\n-->");
