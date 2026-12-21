import { gzipSync } from "node:zlib";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const buildDirectory = path.resolve(".next");
const manifestPath = path.join(buildDirectory, "app-build-manifest.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const routeEntries = Object.entries(manifest.pages ?? {}).filter(([route]) =>
  route.startsWith("/(marketing)/"),
);
const budget = 90 * 1024;
let hasFailure = false;
const routeFiles = routeEntries.map(([, files]) =>
  [...new Set(files)].filter((file) => file.endsWith(".js")),
);
const commonFiles = routeFiles.length
  ? routeFiles[0].filter((file) =>
      routeFiles.every((files) => files.includes(file)),
    )
  : [];
let commonBytes = 0;
for (const file of commonFiles) {
  commonBytes += gzipSync(
    await readFile(path.join(buildDirectory, file)),
  ).byteLength;
}

console.log(
  `Shared app runtime             ${(commonBytes / 1024).toFixed(1)} KB gzip`,
);

for (const [route, files] of routeEntries) {
  const jsFiles = [...new Set(files)]
    .filter((file) => file.endsWith(".js"))
    .filter((file) => !commonFiles.includes(file));
  let routeBytes = 0;

  for (const file of jsFiles) {
    const absolutePath = path.join(buildDirectory, file);
    await stat(absolutePath);
    routeBytes += gzipSync(await readFile(absolutePath)).byteLength;
  }

  const size = `${(routeBytes / 1024).toFixed(1)} KB gzip`;
  console.log(`${route.padEnd(38)} ${size}`);
  if (routeBytes > budget) {
    hasFailure = true;
    console.error(`Route budget exceeded: ${route} is ${size} (limit 90 KB).`);
  }
}

if (hasFailure) process.exitCode = 1;
