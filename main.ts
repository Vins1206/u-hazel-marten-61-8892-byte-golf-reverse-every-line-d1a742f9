const fs = require("fs");
const [path] = fs.globSync("/input/*");
const lines = fs.readFileSync(path, "utf8").split("\n");
if (!lines.at(-1)) lines.pop();
fs.writeFileSync(
  path.replace(/in/g, "out"),
  lines.map(line => [...line].reverse().join("") + "\n").join("")
);
