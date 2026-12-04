import {
  chmodSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { TextDecoder } from "node:util";

try {
  const entryBytes = readFileSync(new URL("./entry.txt", import.meta.url));
  const source = new TextDecoder("utf-8", {
    fatal: true,
    ignoreBOM: true,
  }).decode(entryBytes);
  const line = source.endsWith("\n") ? source.slice(0, -1) : source;
  const characterCount = [...line].length;

  if (
    !source.endsWith("\n") ||
    characterCount < 1 ||
    characterCount > 199 ||
    line.trim().length === 0 ||
    /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(line)
  ) {
    throw new Error(
      "entry.txt must contain one nonblank line of 1–199 Unicode code points, no control, formatting, or line-separator characters, and exactly one final LF.",
    );
  }

  const requestedDirectory = process.env.MAKEFUN_OUTPUT_DIR;
  const scriptDirectory = fileURLToPath(new URL("./", import.meta.url));
  let outputDirectory = fileURLToPath(new URL("./output/", import.meta.url));

  if (requestedDirectory === undefined) {
    mkdirSync(outputDirectory, { recursive: true, mode: 0o755 });
  } else {
    if (requestedDirectory.length === 0) {
      throw new Error(
        "MAKEFUN_OUTPUT_DIR is set but empty; supply an existing output directory.",
      );
    }

    outputDirectory = resolve(scriptDirectory, requestedDirectory);

    if (!statSync(outputDirectory).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory.");
    }
  }

  const artifactPath = join(outputDirectory, "entry.txt");
  writeFileSync(artifactPath, entryBytes);
  chmodSync(artifactPath, 0o644);
  process.stdout.write(entryBytes);
} catch (failure) {
  const detail = failure instanceof Error ? failure.message : String(failure);
  process.stderr.write(`Cannot produce the entry: ${detail}\n`);
  process.exitCode = 1;
}
