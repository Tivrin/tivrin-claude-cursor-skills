#!/usr/bin/env node
/**
 * Tivrin AI IDE Skills & Rules Installer (Zero Dependencies, Node 20+)
 *
 * Usage:
 *   node bin/install.mjs --target claude|cursor|windsurf|copilot|cline|all [--dest /path/to/repo] [--dry-run]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const TARGETS = {
  claude: [
    { src: "skills/tivrin-job-search/SKILL.md", dest: ".claude/skills/tivrin-job-search/SKILL.md" },
  ],
  cursor: [
    { src: "cursor/.cursorrules", dest: ".cursorrules" },
    { src: "cursor/.cursor/rules/tivrin-career.mdc", dest: ".cursor/rules/tivrin-career.mdc" },
    { src: "cursor/.cursor/mcp.json", dest: ".cursor/mcp.json" },
  ],
  windsurf: [
    { src: "windsurf/.windsurfrules", dest: ".windsurfrules" },
    { src: "windsurf/mcp_config.json", dest: ".windsurf/mcp_config.json" },
  ],
  copilot: [
    { src: "copilot/.github/copilot-instructions.md", dest: ".github/copilot-instructions.md" },
    { src: "copilot/.vscode/mcp.json", dest: ".vscode/mcp.json" },
  ],
  cline: [
    { src: "cline/.clinerules", dest: ".clinerules" },
    { src: "cline/mcp_settings.json", dest: ".cline/mcp_settings.json" },
  ],
};

function parseArgs(argv) {
  const opts = { target: "all", dest: process.cwd(), dryRun: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--help" || a === "-h") opts.help = true;
    else if (a === "--dry-run") opts.dryRun = true;
    else if (a === "--target" || a === "-t") opts.target = argv[++i] || "all";
    else if (a === "--dest" || a === "-d") opts.dest = path.resolve(argv[++i] || process.cwd());
  }
  return opts;
}

const opts = parseArgs(process.argv.slice(2));

if (opts.help) {
  console.log(`Tivrin AI IDE Skills Installer

Usage:
  node bin/install.mjs --target <claude|cursor|windsurf|copilot|cline|all> [--dest <dir>] [--dry-run]

Examples:
  node bin/install.mjs --target cursor
  node bin/install.mjs --target claude --dest ~/my-workspace
  node bin/install.mjs --target all --dry-run
`);
  process.exit(0);
}

const selectedKeys =
  opts.target === "all"
    ? Object.keys(TARGETS)
    : opts.target
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);

for (const key of selectedKeys) {
  if (!TARGETS[key]) {
    console.error(`Unknown target "${key}". Valid targets: ${Object.keys(TARGETS).join(", ")}, all`);
    process.exit(1);
  }
}

let copied = 0;
for (const key of selectedKeys) {
  for (const item of TARGETS[key]) {
    const from = path.join(REPO_ROOT, item.src);
    const to = path.join(opts.dest, item.dest);
    if (!fs.existsSync(from)) {
      console.error(`Missing source template: ${from}`);
      process.exit(1);
    }
    if (opts.dryRun) {
      console.log(`[dry-run] [${key}] ${item.src} -> ${to}`);
    } else {
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(from, to);
      console.log(`[installed] [${key}] ${item.dest}`);
    }
    copied++;
  }
}

console.log(
  `\n${opts.dryRun ? "Dry-run verified" : "Installed"} ${copied} Tivrin IDE rule/config file(s) for [${selectedKeys.join(", ")}].\n` +
    `Tip: Connect Claude Code directly via: claude mcp add --transport http tivrin-public https://tivrin.com/mcp/public`
);
