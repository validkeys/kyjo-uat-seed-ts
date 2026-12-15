#!/usr/bin/env node
// The seed stub: the teammates replace this with the real stats CLI.
const command = process.argv[2];
if (command !== "summary") {
  console.error("usage: stats summary <numbers...>");
  process.exit(1);
}
console.error("stats: not implemented");
process.exit(1);
