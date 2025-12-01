export function parseArgs(argv) {
  const args = { filter: null, count: false };
  for (const a of argv) {
    if (a.startsWith("--filter=")) args.filter = a.slice("--filter=".length);
    if (a === "--count") args.count = true;
  }
  return args;
}
