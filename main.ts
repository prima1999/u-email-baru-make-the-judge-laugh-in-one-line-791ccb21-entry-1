import { mkdirSync, writeFileSync } from "node:fs";
const FS_ENCODING = "utf8";
const punchline = "My mum found my childhood diary and left a voicemail saying she has questions, " + "mostly about why I wrote 'do not open' on the page where I ranked my siblings by who I would save from a fire.";
const outDir = "/output"; // grader output directory
const outPath = `${outDir}/entry.txt`;
mkdirSync(outDir, { recursive: true }); // ensure the folder exists
writeFileSync(outPath, punchline, FS_ENCODING);
