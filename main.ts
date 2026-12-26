import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Header: what the recipe makes, batch size and concentration.
const HEADER = "Dark Coffee-Vanilla Perfume, 20g batch (18% concentrate)";

// Ingredients: exact gram weights summing to the 20g batch.
const INGREDIENTS =
  "Weigh: perfumer's alcohol 16.4g; coffee absolute 1.4g; vanilla absolute 1.1g; jasmine absolute 0.35g; orange blossom absolute 0.3g; pear accord 0.2g; patchouli 0.12g; cedarwood 0.08g; pink pepper 0.05g.";

// Steps: coffee-vanilla pre-maceration first, then blending order.
const STEPS =
  "Steps: dissolve coffee and vanilla in the alcohol first and rest 48 hours; this pre-maceration keeps the coffee bitter-dark, never milky. Add patchouli and cedar, then the florals and pear, pink pepper last. Shake 20 seconds.";

// Maceration and curing times.
const MACERATION =
  "Macerate 4 weeks in a cool, dark place, shaking every few days; cure 1 more week after bottling before wearing.";

// Safety: patch test, flammability, ingestion.
const SAFETY =
  "Safety: patch-test a drop on the inner elbow and wait 24 hours; stop if it itches or reddens. Flammable: keep from flames, eyes and children; never ingest.";

// One section per line, no trailing newline.
const ENTRY = [HEADER, INGREDIENTS, STEPS, MACERATION, SAFETY].join("\n");

// Spec guards (program/v1: UTF-8 text, 1 to 1000 characters).
const EXPECTED_LENGTH = 753;
const chars = [...ENTRY].length; // count code points, not UTF-16 units
const bytes = Buffer.byteLength(ENTRY, "utf8");

if (chars === 0) throw new Error("entry is empty");
if (chars > 1000) throw new Error(`entry too long: ${chars} characters`);
if (chars !== EXPECTED_LENGTH) {
  throw new Error(`entry length ${chars} != expected ${EXPECTED_LENGTH}`);
}
if (bytes !== EXPECTED_LENGTH) {
  throw new Error(`entry is ${bytes} UTF-8 bytes, expected ${EXPECTED_LENGTH} (ASCII-only text)`);
}
if (/\s$/.test(ENTRY)) throw new Error("entry must not end with whitespace or a newline");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
