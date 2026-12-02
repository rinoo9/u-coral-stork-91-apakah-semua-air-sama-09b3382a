import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Tidak \u2014 air hujan gratis, air mineral tiga ribu, air mata asin: sama-sama H\u2082O, yang sama cuma namanya.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
