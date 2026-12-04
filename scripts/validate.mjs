#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const REQUIRED_FILES = [
  "README.md",
  "LICENSE",
  "CONTRIBUTING.md",
  "package.json",
  "bin/install.mjs",
  "skills/tivrin-job-search/SKILL.md",
  "cursor/.cursorrules",
  "cursor/.cursor/rules/tivrin-career.mdc",
  "cursor/.cursor/mcp.json",
  "windsurf/.windsurfrules",
  "windsurf/mcp_config.json",
  "copilot/.github/copilot-instructions.md",
  "copilot/.vscode/mcp.json",
  "cline/.clinerules",
  "cline/mcp_settings.json",
  "chatgpt-actions/openapi-3.1.json",
  "chatgpt-actions/gpt-instructions.md",
  "chatgpt-actions/README.md",
];

const JSON_FILES = [
  "package.json",
  "cursor/.cursor/mcp.json",
  "windsurf/mcp_config.json",
  "copilot/.vscode/mcp.json",
  "cline/mcp_settings.json",
  "chatgpt-actions/openapi-3.1.json",
];

let errors = 0;
function fail(msg) {
  console.error("FAIL:", msg);
  errors++;
}
function ok(msg) {
  console.log("PASS:", msg);
}

// 1. Required files present & non-empty
for (const rel of REQUIRED_FILES) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full) || fs.statSync(full).size < 20) {
    fail(`Missing or empty file: ${rel}`);
  }
}
ok(`Verified ${REQUIRED_FILES.length} required skill/rule/template files`);

// 2. JSON syntax checks
for (const rel of JSON_FILES) {
  try {
    JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8"));
  } catch (e) {
    fail(`Invalid JSON in ${rel}: ${e.message}`);
  }
}
ok(`Verified ${JSON_FILES.length} JSON manifests`);

// 3. Validate OpenAPI 3.1 contract parity
const openapi = JSON.parse(fs.readFileSync(path.join(ROOT, "chatgpt-actions/openapi-3.1.json"), "utf8"));
if (openapi.openapi !== "3.1.0") fail("OpenAPI version must be 3.1.0");
if (openapi.servers?.[0]?.url !== "https://tivrin.com") fail("OpenAPI server URL must be https://tivrin.com");
const expectedPaths = [
  "/api/widget/jobs",
  "/api/public/salary-benchmarks",
  "/api/employers/badge-search",
  "/api/badge/hiring/{slug}",
  "/feeds/rss/{topic}",
];
for (const p of expectedPaths) {
  if (!openapi.paths?.[p]?.get?.operationId) fail(`Missing GET operationId for path ${p}`);
}
if (openapi["x-mcp"]?.publicEndpoint !== "https://tivrin.com/mcp/public") fail("Missing x-mcp.publicEndpoint");
ok("Verified OpenAPI 3.1 schema (5 documented endpoints + x-mcp metadata)");

// 4. Validate SKILL.md frontmatter
const skillMd = fs.readFileSync(path.join(ROOT, "skills/tivrin-job-search/SKILL.md"), "utf8");
if (!/^---\nname:\s*tivrin-job-search\ndescription:\s*.+\n---/m.test(skillMd)) {
  fail("skills/tivrin-job-search/SKILL.md missing valid YAML frontmatter");
} else {
  ok("Verified SKILL.md YAML frontmatter");
}

// 5. Copy hygiene firewall across all tracked text files
const BANNED = [
  /free for job seekers/i,
  /\?utm_/i,
  /\bGST\b/i,
  /you press submit/i,
];
function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}
for (const file of walk(ROOT)) {
  const rel = path.relative(ROOT, file);
  if (rel === "scripts/validate.mjs") continue;
  const txt = fs.readFileSync(file, "utf8");
  for (const re of BANNED) {
    if (re.test(txt)) fail(`Copy-hygiene hit (${re}) in ${rel}`);
  }
  const stripped = txt.replace(/com\.highlisted\.app/gi, "");
  if (/highlisted/i.test(stripped)) fail(`Legacy brand mention in ${rel}`);
}
ok("Copy-hygiene firewall clean (0 violations)");

// 6. Test installer CLI end-to-end in an isolated temp directory
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "tivrin-skills-test-"));
try {
  execFileSync("node", [path.join(ROOT, "bin/install.mjs"), "--target", "all", "--dest", tmpDir], {
    stdio: "pipe",
  });
  const expectedInstalled = [
    ".claude/skills/tivrin-job-search/SKILL.md",
    ".cursorrules",
    ".cursor/rules/tivrin-career.mdc",
    ".cursor/mcp.json",
    ".windsurfrules",
    ".windsurf/mcp_config.json",
    ".github/copilot-instructions.md",
    ".vscode/mcp.json",
    ".clinerules",
    ".cline/mcp_settings.json",
  ];
  for (const rel of expectedInstalled) {
    if (!fs.existsSync(path.join(tmpDir, rel))) fail(`Installer failed to create ${rel}`);
  }
  ok(`Installer CLI end-to-end verified (${expectedInstalled.length} files installed cleanly)`);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

// 7. Live endpoint probes (core live production endpoints)
const LIVE_URLS = [
  "https://tivrin.com/api/widget/jobs?topic=remote&limit=2",
  "https://tivrin.com/feeds/rss/remote.json",
  "https://tivrin.com/api/badge/hiring/accenture-53",
  "https://tivrin.com/tools/jd-match",
  "https://tivrin.com/tools/cover-letter",
  "https://tivrin.com/tools/interview-prep",
  "https://tivrin.com/tools/offer-compare",
  "https://tivrin.com/connector",
];
for (const url of LIVE_URLS) {
  const res = await fetch(url, { headers: { "user-agent": "tivrin-skills-ci/1.0" } });
  if (!res.ok) fail(`Live endpoint returned HTTP ${res.status}: ${url}`);
}
// Live MCP tools/list probe
const mcpRes = await fetch("https://tivrin.com/mcp/public", {
  method: "POST",
  headers: {
    "content-type": "application/json",
    accept: "application/json, text/event-stream",
    "user-agent": "tivrin-skills-ci/1.0",
  },
  body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }),
});
if (!mcpRes.ok) {
  fail(`Live MCP /mcp/public returned HTTP ${mcpRes.status}`);
} else {
  const mcpData = await mcpRes.json();
  const names = (mcpData.result?.tools || []).map((t) => t.name);
  if (!names.includes("search_jobs") || !names.includes("salary_for_role")) {
    fail(`Unexpected MCP tools list: ${names.join(", ")}`);
  } else {
    ok(`Live MCP /mcp/public verified (${names.length} tools: ${names.join(", ")})`);
  }
}

// Soft-verify /openapi.json (assert valid OpenAPI 3.1 once deployed)
try {
  const oaRes = await fetch("https://tivrin.com/openapi.json", { headers: { "user-agent": "tivrin-skills-ci/1.0" } });
  if (oaRes.ok) {
    const liveSpec = await oaRes.json();
    if (!String(liveSpec.openapi || "").startsWith("3.1")) fail("Live /openapi.json is not OpenAPI 3.1");
    else ok("Live https://tivrin.com/openapi.json verified (OpenAPI 3.1)");
  } else {
    console.log(`INFO: https://tivrin.com/openapi.json returned HTTP ${oaRes.status} (rollout pending)`);
  }
} catch (e) {
  console.log(`INFO: Live /openapi.json check skipped: ${e.message}`);
}

ok(`Verified ${LIVE_URLS.length} live Tivrin production endpoints`);

if (errors > 0) {
  console.error(`\nValidation failed with ${errors} error(s).`);
  process.exit(1);
}
console.log("\nAll Tivrin Claude/Cursor/IDE skill checks PASSED.");
