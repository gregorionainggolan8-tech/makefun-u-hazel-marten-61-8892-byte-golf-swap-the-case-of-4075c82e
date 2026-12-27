import fs from "node:fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(output, { recursive: true });
for (const entry of fs.readdirSync(input, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
  if (!entry.isFile()) continue;
  const name = entry.name;
  if (!name.endsWith(".in")) continue;
  const data = fs.readFileSync(input + "/" + name);
  for (let i = 0; i < data.length; i++) {
    // XOR 32 flips case only for ASCII letters; other bytes stay untouched.
    const lower = data[i] | 32;
    if (lower >= 97 && lower <= 122) data[i] ^= 32;
  }
  fs.writeFileSync(output + "/" + name.slice(0, -3) + ".out", data);
}
