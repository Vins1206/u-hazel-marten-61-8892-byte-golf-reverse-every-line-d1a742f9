const fs = require("fs");
const [file] = fs.readdirSync("/input");
const lines = fs.readFileSync("/input/" + file, "utf8").split("\n");
if (!lines.at(-1)) lines.pop();
fs.writeFileSync(
  "/output/" + file.replace(".in", ".out"),
  lines.map(line => [...line].reverse().join("") + "\n").join("")
);
