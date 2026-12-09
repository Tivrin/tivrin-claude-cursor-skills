# Tivrin AI IDE Skills, Rules & ChatGPT Actions Pack

[![Validate IDE Skills](https://github.com/Tivrin/tivrin-claude-cursor-skills/actions/workflows/validate.yml/badge.svg)](https://github.com/Tivrin/tivrin-claude-cursor-skills/actions/workflows/validate.yml)
[![MCP Public](https://img.shields.io/badge/MCP-Zero_Auth_Live-111111?logo=anthropic&logoColor=FACC15)](https://tivrin.com/connector)
[![OpenAPI 3.1](https://img.shields.io/badge/OpenAPI-3.1.0-111111?logo=openapiinitiative&logoColor=22C55E)](https://tivrin.com/openapi.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Add live global job search (**500,000+ verified direct-employer roles** across **34,000+ employers** in **28 global markets**), employer-stated salary benchmarks, and ATS resume-vs-JD matching directly into **Claude Code, Cursor, Windsurf, GitHub Copilot, Cline / Roo Code, and ChatGPT Custom GPT Actions** in 10 seconds — zero API keys required ([Tivrin](https://tivrin.com)).

---

## 10-Second Install

```bash
git clone https://github.com/Tivrin/tivrin-claude-cursor-skills.git
cd tivrin-claude-cursor-skills

# Install into your workspace (choose: claude, cursor, windsurf, copilot, cline, or all)
node bin/install.mjs --target cursor --dest /path/to/your/workspace
node bin/install.mjs --target claude --dest /path/to/your/workspace
node bin/install.mjs --target all --dest /path/to/your/workspace
```

Connect **Claude Code** directly to Tivrin's live zero-auth MCP server:

```bash
claude mcp add --transport http tivrin-public https://tivrin.com/mcp/public
```

---

## Included Ready-to-Use IDE Packs

| AI IDE / Agent | Files Included | Install Path | Live Backend |
| :--- | :--- | :--- | :--- |
| **Claude Code / Agent Skills** | [`skills/tivrin-job-search/SKILL.md`](skills/tivrin-job-search/SKILL.md) | `.claude/skills/tivrin-job-search/SKILL.md` | `https://tivrin.com/mcp/public` |
| **Cursor** | [`cursor/.cursorrules`](cursor/.cursorrules) · [`tivrin-career.mdc`](cursor/.cursor/rules/tivrin-career.mdc) · [`mcp.json`](cursor/.cursor/mcp.json) | `.cursorrules`, `.cursor/rules/`, `.cursor/mcp.json` | Streamable HTTP MCP |
| **Windsurf** | [`windsurf/.windsurfrules`](windsurf/.windsurfrules) · [`mcp_config.json`](windsurf/mcp_config.json) | `.windsurfrules`, `.windsurf/mcp_config.json` | Streamable HTTP MCP |
| **GitHub Copilot (VS Code)** | [`copilot-instructions.md`](copilot/.github/copilot-instructions.md) · [`mcp.json`](copilot/.vscode/mcp.json) | `.github/copilot-instructions.md`, `.vscode/mcp.json` | Streamable HTTP MCP |
| **Cline / Roo Code** | [`cline/.clinerules`](cline/.clinerules) · [`mcp_settings.json`](cline/mcp_settings.json) | `.clinerules`, `.cline/mcp_settings.json` | Streamable HTTP MCP |
| **ChatGPT Custom GPT / OpenAI Assistants / LangChain / CrewAI** | [`openapi-3.1.json`](chatgpt-actions/openapi-3.1.json) · [`gpt-instructions.md`](chatgpt-actions/gpt-instructions.md) · [`README.md`](chatgpt-actions/README.md) | Import URL `https://tivrin.com/openapi.json` | Zero-auth OpenAPI 3.1 REST |

---

## Live Zero-Auth Endpoints

### 1. Public MCP Server ([`https://tivrin.com/mcp/public`](https://tivrin.com/mcp/public))
- `search_jobs` — Filter **500,000+ verified direct-employer roles** across **34,000+ employers** in **28 global markets** by `query`, `country` (`US`, `GB`, `AE`, `SA`, `SG`, `DE`, `CA`, `AU`, `IN`, `REMOTE`), `city`, `remote`, `experience_years`, `job_type`, `field`, `visa_sponsored`, `posted_within_days`, and `currency`.
- `get_job` — Full role requirements, employer-stated pay band, work mode, and official direct apply URL.
- `list_fields` — Supported job fields and live role counts.
- `salary_for_role` & `get_market_salary_guide` — Live employer-stated compensation percentiles in native currencies (`USD`, `GBP`, `EUR`, `AED`, `INR`).
- `preview_candidate_demand` & `draft_job_post_link` — Aggregate talent availability tier preview and 20-second web/WhatsApp job post drafting.
- `sample_vetted_candidates` & `generate_blind_shortlist_link` — Strictly zero-PII Top-10 vetted candidate shortlist and 72-hour shareable hiring link.

*(All **9** tools also work via **`tivrin-mcp-server 1.3.1`**: `npx -y github:Tivrin/tivrin-mcp-server`, or subscribe to `10,700+` verified 100%-remote roles via [`https://tivrin.com/feeds/generic-remote.xml`](https://tivrin.com/feeds/generic-remote.xml).)*

*(Need personal resume matching, saved jobs, or recruiter tools? Use the OAuth 2.1 endpoint at `https://tivrin.com/mcp`.)*

### 2. Public OpenAPI 3.1 Spec & REST Endpoints
- **Canonical OpenAPI 3.1 URL:** `https://tivrin.com/openapi.json` *(mirror: `https://tivrin.com/api/public/openapi.json`)*
- `GET /api/widget/jobs` (`searchJobs`) — `topic`, `role`, `q`, `company`, `city`, `campus`, `remote`, `limit`
- `GET /api/public/salary-benchmarks` (`getSalaryBenchmarks`) — `role`, `field`, `city`, `experience`, `currency`
- `GET /api/employers/badge-search` (`searchHiringEmployers`) — `q`, `limit`
- `GET /api/badge/hiring/{slug}` (`getHiringBadgeSvg`) — `theme=dark|light`
- `GET /feeds/rss/{topic}` (`getTopicFeed`) — `format=rss|atom|json`, `limit`

---

## Example Prompts Inside Your AI IDE

1. **Live Role Discovery:** *"Use Tivrin to find 10 remote Senior Staff Backend roles posted in the last 14 days with stated USD salary bands."*
2. **Resume-vs-JD ATS Audit:** *"Fetch the full JD for this Tivrin role with `get_job`, compare it against `resume.tex` in this folder, list missing required keywords, and rewrite my top 4 bullets into quantified XYZ statements."*
3. **Offer Benchmarking:** *"Check live employer-stated salaries for Staff ML Engineer in London, Dubai, and Remote Worldwide and compare my two offers."*

---

## Companion Tivrin Career Tools & Ecosystem

- **1-Click Career-Portal Autofill Extension (Chrome, Edge, Firefox, Opera):** [tivrin.com/extension](https://tivrin.com/extension) · [Download Desktop & Mobile Apps](https://tivrin.com/download)
- **2026 Hiring Pulse Report (Live Benchmarks):** [tivrin.com/reports/hiring-pulse-2026](https://tivrin.com/reports/hiring-pulse-2026)
- **Global Visa Sponsor & Eligibility Checker:** [tivrin.com/tools/visa-checker](https://tivrin.com/tools/visa-checker)
- **ATS Resume Score & Parser Audit:** [tivrin.com/tools/resume-score](https://tivrin.com/tools/resume-score)
- **ATS Resume vs JD Match Grader:** [tivrin.com/tools/jd-match](https://tivrin.com/tools/jd-match)
- **AI Cover Letter & Cold Outreach Studio:** [tivrin.com/tools/cover-letter](https://tivrin.com/tools/cover-letter)
- **STAR Interview Prep Coach:** [tivrin.com/tools/interview-prep](https://tivrin.com/tools/interview-prep)
- **Multi-Currency Offer Compare:** [tivrin.com/tools/offer-compare](https://tivrin.com/tools/offer-compare)
- **Full MCP CLI & 8-Client Configurator:** [Tivrin/tivrin-mcp-server](https://github.com/Tivrin/tivrin-mcp-server)
- **ATS Form Field & Portal Engineering Guide:** [Tivrin/ats-form-field-guide](https://github.com/Tivrin/ats-form-field-guide)

---

## Contributing & License

Pull requests adding support for additional AI IDEs (Zed, Continue, Aider, JetBrains AI, Gemini CLI, Codex CLI) or workflow prompt recipes are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md). Licensed under the [MIT License](LICENSE).
