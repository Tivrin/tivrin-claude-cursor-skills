# ChatGPT Custom GPT Actions — Tivrin Live OpenAPI 3.1 Setup

Connect any **ChatGPT Custom GPT**, **OpenAI Assistant**, **LangChain**, **CrewAI**, or **AutoGen** workflow to Tivrin's live job index (**500,000+ verified direct-employer roles** across **34,000+ employers** in **28 global markets**) in 30 seconds — zero API keys required.

## 1-Click Import into ChatGPT Custom GPT

1. Open [ChatGPT → My GPTs → Create a GPT](https://chatgpt.com/gpts/editor).
2. Paste the instructions from [`gpt-instructions.md`](gpt-instructions.md) into **Instructions**.
3. Scroll to **Actions → Create new action → Import from URL** and paste:
   ```text
   https://tivrin.com/openapi.json
   ```
   *(Mirror URL: `https://tivrin.com/api/public/openapi.json`, or paste the local template [`openapi-3.1.json`](openapi-3.1.json) directly.)*
4. Leave **Authentication** set to **None** (all documented endpoints are zero-auth public endpoints with CORS `*`).
5. Click **Test** on `searchJobs` (for example `topic=remote&limit=5`) and save your GPT.

## Documented Operations

| Operation ID | Method & Path | Purpose |
| :--- | :--- | :--- |
| `searchJobs` | `GET /api/widget/jobs` | Search live direct-employer roles by `topic`, `role`, `q`, `company`, `city`, `campus`, `remote`, `limit` |
| `getSalaryBenchmarks` | `GET /api/public/salary-benchmarks` | Employer-stated salary percentiles by `role`, `field`, `city`, `experience`, `currency` |
| `searchHiringEmployers` | `GET /api/employers/badge-search` | Lookup active hiring companies and live badge slugs (`q`, `limit`) |
| `getHiringBadgeSvg` | `GET /api/badge/hiring/{slug}` | Live dark/light SVG Hiring Badge showing real-time open roles |
| `getTopicFeed` | `GET /feeds/rss/{topic}` | Live RSS 2.0, Atom 1.0, or JSON Feed 1.1 topic stream (`format=rss\|atom\|json`) |

## Also Available via MCP

Prefer native Model Context Protocol? Point any MCP client directly at:
- **Public Zero-Auth MCP:** `https://tivrin.com/mcp/public`
- **OAuth 2.1 Personal MCP:** `https://tivrin.com/mcp`
- **MCP Server Card:** `https://tivrin.com/.well-known/mcp/server-card.json`
