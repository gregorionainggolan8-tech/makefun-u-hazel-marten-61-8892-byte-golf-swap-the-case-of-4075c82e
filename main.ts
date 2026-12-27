import fs from "node:fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(output, { recursive: true });
for (const name of fs.readdirSync(input).sort()) {
  if (!name.endsWith(".in")) continue;
  const data = fs.readFileSync(input + "/" + name);
  for (let i = 0; i < data.length; i++) {
    const c = data[i] | 32;
    if (c >= 97 && c <= 122) data[i] ^= 32;
  }
  fs.writeFileSync(output + "/" + name.slice(0, -3) + ".out", data);
}
