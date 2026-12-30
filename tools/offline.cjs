// Optional single-file export for a classroom with limited connectivity.
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..", "docs");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const embed = (name) => fs.readFileSync(path.join(root, name)).toString("base64");
const css = read("style.css").replace(
  /url\((fonts\/[^)]+\.woff)\)/g,
  (_, name) => "url(data:font/woff;base64," + embed(name) + ")",
);
const notices = ["inter", "space-grotesk", "noto"]
  .map((name) => read("fonts/" + name + "-OFL.txt"))
  .join("\n");
const html = read("index.html")
  .replace(
    "</body>",
    () =>
      "<!-- Bundled licenses\n" +
      notices +
      "\n" +
      ["math-LICENSE.txt", "math-NOTICE.txt", "math.js.LICENSE.txt"]
        .map((x) => read("vendor/" + x))
        .join("\n")
        .replaceAll("--", "–") +
      "\n-->\n</body>",
  )
  .replace('<link rel="stylesheet" href="platform.css">', () => "<style>" + read("platform.css") + "</style>")
  .replace('<link rel="stylesheet" href="circuits.css">', () => "<style>" + read("circuits.css") + "</style>")
  .replace('<link rel="stylesheet" href="courses24.css">', () => "<style>" + read("courses24.css") + "</style>")
  .replace('<link rel="manifest" href="manifest.webmanifest">', "")
  .replace('href="mark.svg"', 'href="data:image/svg+xml;base64,' + embed("mark.svg") + '"')
  .replace('src="mark.svg"', 'src="data:image/svg+xml;base64,' + embed("mark.svg") + '"')
  .replace('<link rel="stylesheet" href="style.css">', () => "<style>\n" + css + "\n</style>")
  .replace(/<script src="([^"]+)"><\/script>/g, (_, name) => "<script>\n" + read(name) + "\n</script>");
const output = path.resolve(process.argv[2] || "MathVerse-v24-Offline.html");
fs.writeFileSync(output, html);
console.log("Created " + output);
