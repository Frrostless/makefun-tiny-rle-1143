import fs from "fs";

// Tiny RLE: input is T followed by T uppercase strings.
// Output each string run-length encoded as <count><char> pairs.

const inp = process.env.MAKEFUN_INPUT_DIR || "/input";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(inp)[0];
const tokens = fs.readFileSync(inp + "/" + name, "utf8").trim().split(/\s+/);
const lines = tokens.slice(1).map((s) => {
  let encoded = "";
  for (let i = 0; i < s.length; ) {
    let j = i;
    while (j < s.length && s[j] === s[i]) j++;
    encoded += String(j - i) + s[i];
    i = j;
  }
  return encoded;
});
fs.mkdirSync(out, { recursive: true });
const path = out + "/" + name.replace(/\..*$/, ".out");
fs.writeFileSync(path, lines.join("\n") + "\n");
fs.chmodSync(path, 0o644);
