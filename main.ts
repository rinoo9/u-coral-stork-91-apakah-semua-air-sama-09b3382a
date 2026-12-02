import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Tidak — air hujan gratis, air mineral tiga ribu, air mata asin: sama-sama H₂O, yang beda cuma harganya dan alasan kamu nangis.";

if (ENTRY.length > 140) {
  throw new Error(`Entry too long: ${ENTRY.length} chars (max 140)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
