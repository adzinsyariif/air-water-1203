import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Nggak: rumusnya sama, nasibnya beda — satu jadi kopi, satu jadi banjir, satu jadi alasan nangis di shower.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
