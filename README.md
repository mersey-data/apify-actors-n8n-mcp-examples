# apify-actors-n8n-mcp-examples: Apify Actors with n8n, Make and MCP examples

Runnable examples for five public Actors by [mersey-data](https://apify.com/mersey-data?utm_source=github&utm_medium=readme&utm_campaign=apify_examples) on Apify Store: Python, JavaScript, curl, n8n, Make and MCP (Claude Desktop, Cursor, LangChain).

| Actor | What it does | Pricing |
| --- | --- | --- |
| [verified-b2b-leads](https://apify.com/mersey-data/verified-b2b-leads?utm_source=github&utm_medium=readme&utm_campaign=apify_examples) | Emails published on company websites, or local businesses by category and city (OpenStreetMap), with MX-checked emails, phones, address, socials and UK Companies House directors | $8 / 1k leads ($0.008/lead) |
| [linkedin-jobs-scraper](https://apify.com/mersey-data/linkedin-jobs-scraper?utm_source=github&utm_medium=readme&utm_campaign=apify_examples) | Public LinkedIn jobs by keyword, location or search URL; optional job details (salary, applicants, seniority, recruiter / job poster) | $0.60 / 1k jobs ($0.0006/job), $1.20 / 1k with details |
| [google-trends-bulk-scraper](https://apify.com/mersey-data/google-trends-bulk-scraper?utm_source=github&utm_medium=readme&utm_campaign=apify_examples) | Bulk Google Trends: interest over time, regions, top and rising related queries (incl. Breakout), trend direction, brand comparisons | $2 / 1k queries ($0.002/query) |
| [tiktok-profile-scraper](https://apify.com/mersey-data/tiktok-profile-scraper?utm_source=github&utm_medium=readme&utm_campaign=apify_examples) | TikTok profiles for influencer research and analytics: followers, bio link, business / TikTok Shop flags, recent videos with views, likes, comments, shares, saves, hashtags, engagement rate | $2 / 1k profiles ($0.002/profile), $4 / 1k with recent videos |
| [telegram-channel-scraper](https://apify.com/mersey-data/telegram-channel-scraper?utm_source=github&utm_medium=readme&utm_campaign=apify_examples) | Public Telegram channel posts with views, reactions, media, links, polls; date and keyword filters; channel profiles | $0.50 / 1k posts ($0.0005/post), $1 / 1k channel profiles |

Pay per event, no start fee. Rows without data (not found, invalid input, no results) are not charged.

> No-code? Run any Actor directly in Apify Console — the $5/mo free tier covers ~625 verified B2B leads or ~10,000 Telegram posts.

## Quick start

```bash
export APIFY_TOKEN="your-apify-token"   # Apify Console > Settings > API & Integrations

# curl
bash curl/verified-b2b-leads.sh

# Python
pip install requests
python python/verified_b2b_leads.py

# JavaScript (Node.js 18+)
node javascript/verified-b2b-leads.mjs
```

All examples call the synchronous endpoint, which waits for the run and returns the dataset items:

```
POST https://api.apify.com/v2/acts/mersey-data~<actor>/run-sync-get-dataset-items?format=json&clean=true&maxTotalChargeUsd=<cap>
```

`maxTotalChargeUsd` caps the cost of one run. If a run takes longer than 300 seconds the sync endpoint returns HTTP 408; for large jobs start the Actor asynchronously (`POST /v2/acts/<actor>/runs`) and read `/v2/datasets/<id>/items` when it finishes.

## Sample output

<details>
<summary>Sample output JSON (verified-b2b-leads)</summary>

Real row from a test run (see [`samples/verified-b2b-leads.sample.json`](samples/verified-b2b-leads.sample.json)):

```json
{
  "companyName": "Baycliff Dental & Implant Surgery",
  "website": "https://baycliffdentalsurgery.co.uk",
  "domain": "baycliffdentalsurgery.co.uk",
  "pageTitle": "Dentist in West Derby & Old Swan | Cosmetic Dentist in Liverpool",
  "phones": ["0151 2282200"],
  "address": "73 Baycliff Road, Liverpool, Merseyside, L12 6QT, GB",
  "linkedin": "https://uk.linkedin.com/company/baycliff-dental-surgery",
  "facebook": "https://www.facebook.com/BaycliffDental",
  "instagram": "https://www.instagram.com/baycliffdental",
  "x": "https://twitter.com/BaycliffDental",
  "email": "reception@baycliffdentalsurgery.co.uk",
  "emailType": "role",
  "emailOnOwnDomain": true,
  "emailFoundVia": "mailto",
  "emailSourceUrl": "https://baycliffdentalsurgery.co.uk",
  "verificationStatus": "mx_verified",
  "mxRecords": ["0 baycliffdentalsurgery-co-uk.mail.protection.outlook.com"],
  "dnsStatus": "ok",
  "spfRecord": true,
  "dmarcRecord": true,
  "dmarcPolicy": "reject",
  "mailboxCheck": "unavailable_outbound_port_25_blocked",
  "otherVerifiedEmails": [
    {
      "email": "practicemanager@baycliffdentalsurgery.co.uk",
      "type": "role",
      "sourceUrl": "https://baycliffdentalsurgery.co.uk/privacy-policy/",
      "verificationStatus": "mx_verified"
    }
  ],
  "charged": true
}
```

</details>

## Pay only for new results (`onlyNewResults`)

[LinkedIn Jobs Scraper](https://apify.com/mersey-data/linkedin-jobs-scraper?utm_source=github&utm_medium=readme&utm_campaign=apify_examples) and [Verified B2B Leads](https://apify.com/mersey-data/verified-b2b-leads?utm_source=github&utm_medium=readme&utm_campaign=apify_examples) can remember what they already delivered to you. Turn on `onlyNewResults` and later runs return and charge **only jobs or leads you have not received before**.

- `dedupeKey`: project or client name. Each name keeps its own history, so an agency can keep one history per client.
- `resetDedupeHistory`: set to `true` for one run to clear that history and deliver everything again.
- Off by default: existing inputs keep working unchanged.

| Example | LinkedIn Jobs | Verified B2B Leads |
| --- | --- | --- |
| curl | [`only-new-results/curl/linkedin-jobs-only-new-results.sh`](only-new-results/curl/linkedin-jobs-only-new-results.sh) | [`only-new-results/curl/verified-b2b-leads-only-new-results.sh`](only-new-results/curl/verified-b2b-leads-only-new-results.sh) |
| Python | [`only-new-results/python/linkedin_jobs_only_new_results.py`](only-new-results/python/linkedin_jobs_only_new_results.py) | [`only-new-results/python/verified_b2b_leads_only_new_results.py`](only-new-results/python/verified_b2b_leads_only_new_results.py) |
| JavaScript | [`only-new-results/javascript/linkedin-jobs-only-new-results.mjs`](only-new-results/javascript/linkedin-jobs-only-new-results.mjs) | [`only-new-results/javascript/verified-b2b-leads-only-new-results.mjs`](only-new-results/javascript/verified-b2b-leads-only-new-results.mjs) |

```bash
export APIFY_TOKEN="YOUR_APIFY_TOKEN"
bash only-new-results/curl/linkedin-jobs-only-new-results.sh
```

## Tested workflows

Placeholders such as `YOUR_APIFY_TOKEN`, `<GOOGLE_SHEET_ID>`, `REPLACE_WITH_GOOGLE_SHEET_ID`, `<SLACK_CHANNEL_ID_OR_NAME>` and `<DIGEST_RECIPIENT_EMAIL>` must be replaced with your own values. Connections and credentials are not included: select your own after import.

### Make blueprints (tested end to end)

Import via *Scenarios > Create a new scenario > ... > Import Blueprint*, then pick your Google Sheets, Slack, Gmail and data store connections.

| Blueprint | Actor |
| --- | --- |
| [`workflows/make-tested/01-verified-b2b-leads-weekly-prospecting.make.blueprint.json`](workflows/make-tested/01-verified-b2b-leads-weekly-prospecting.make.blueprint.json) | [verified-b2b-leads](https://apify.com/mersey-data/verified-b2b-leads?utm_source=github&utm_medium=readme&utm_campaign=apify_examples) |
| [`workflows/make-tested/02-linkedin-hiring-signals-weekly-accounts.make.blueprint.json`](workflows/make-tested/02-linkedin-hiring-signals-weekly-accounts.make.blueprint.json) | [linkedin-jobs-scraper](https://apify.com/mersey-data/linkedin-jobs-scraper?utm_source=github&utm_medium=readme&utm_campaign=apify_examples) |
| [`workflows/make-tested/03-google-trends-weekly-brand-share.make.blueprint.json`](workflows/make-tested/03-google-trends-weekly-brand-share.make.blueprint.json) | [google-trends-bulk-scraper](https://apify.com/mersey-data/google-trends-bulk-scraper?utm_source=github&utm_medium=readme&utm_campaign=apify_examples) |
| [`workflows/make-tested/04-tiktok-influencer-weekly-vetting.make.blueprint.json`](workflows/make-tested/04-tiktok-influencer-weekly-vetting.make.blueprint.json) | [tiktok-profile-scraper](https://apify.com/mersey-data/tiktok-profile-scraper?utm_source=github&utm_medium=readme&utm_campaign=apify_examples) |
| [`workflows/make-tested/05-telegram-daily-brand-competitor-monitor.make.blueprint.json`](workflows/make-tested/05-telegram-daily-brand-competitor-monitor.make.blueprint.json) | [telegram-channel-scraper](https://apify.com/mersey-data/telegram-channel-scraper?utm_source=github&utm_medium=readme&utm_campaign=apify_examples) |

### n8n templates

| Workflow | Actor |
| --- | --- |
| [`workflows/n8n-tested/01-verified-b2b-leads-weekly-prospecting.json`](workflows/n8n-tested/01-verified-b2b-leads-weekly-prospecting.json) | [verified-b2b-leads](https://apify.com/mersey-data/verified-b2b-leads?utm_source=github&utm_medium=readme&utm_campaign=apify_examples) |
| [`workflows/n8n-tested/06-agency-multi-client-b2b-sales-pipeline.json`](workflows/n8n-tested/06-agency-multi-client-b2b-sales-pipeline.json) | [verified-b2b-leads](https://apify.com/mersey-data/verified-b2b-leads?utm_source=github&utm_medium=readme&utm_campaign=apify_examples), [linkedin-jobs-scraper](https://apify.com/mersey-data/linkedin-jobs-scraper?utm_source=github&utm_medium=readme&utm_campaign=apify_examples) |

### Agency workflows: only new LinkedIn jobs

| Workflow | For |
| --- | --- |
| [`workflows/agency/n8n-recruiting-agency-only-new-jobs.json`](workflows/agency/n8n-recruiting-agency-only-new-jobs.json) | Recruiting agencies: new jobs from direct employers |
| [`workflows/agency/n8n-b2b-sales-agency-only-new-jobs.json`](workflows/agency/n8n-b2b-sales-agency-only-new-jobs.json) | B2B sales agencies: weekly new hiring signals per client |
| [`workflows/agency/make-02-recruiting-agency-only-new-jobs.blueprint.json`](workflows/agency/make-02-recruiting-agency-only-new-jobs.blueprint.json) | Recruiting agencies (Make) |
| [`workflows/agency/make-02-b2b-sales-agency-only-new-jobs.blueprint.json`](workflows/agency/make-02-b2b-sales-agency-only-new-jobs.blueprint.json) | B2B sales agencies (Make) |

## Folders

- [`python/`](python/) – one script per Actor (`requests`)
- [`javascript/`](javascript/) – one ES module per Actor (built-in `fetch`)
- [`curl/`](curl/) – one shell script per Actor
- [`n8n/`](n8n/) – multi-step n8n workflows (schedule / webhook, run, poll, filter, deduplicate, Google Sheets, Slack / email / Telegram)
- [`make/`](make/) – Make.com scenario blueprints (import via *Scenarios > Import Blueprint*)
- [`mcp/`](mcp/) – MCP setup for AI agents
- [`samples/`](samples/) – real dataset rows from test runs, so you can see every output field
- [`only-new-results/`](only-new-results/) – curl, Python and JavaScript examples with `onlyNewResults`
- [`workflows/`](workflows/) – tested Make blueprints, the n8n templates and agency workflows

## n8n workflows

| Workflow | Actors | Flow |
| --- | --- | --- |
| `01-linkedin-hiring-signals-to-crm.json` | linkedin-jobs-scraper | Weekday schedule → jobs from the past week with details → drop jobs seen before → group by company → skip staffing agencies → Google Sheets → Slack |
| `02-tiktok-google-trends-ecommerce-radar.json` | google-trends-bulk-scraper, tiktok-profile-scraper | Daily → trends + breakout queries → TikTok watchlist with recent videos → opportunity score → Google Sheets → Slack |
| `03-verified-b2b-leads-enrichment-pipeline.json` | verified-b2b-leads | Weekly schedule or webhook with your domain list → keep verified emails → deduplicate by domain and email → Google Sheets → email summary |
| `04-telegram-keyword-alert-monitor.json` | telegram-channel-scraper | Every 30 min → keyword-filtered posts → drop posts already alerted → Google Sheets → Slack + Telegram |
| `05-google-trends-competitor-brand-tracker.json` | google-trends-bulk-scraper | Weekly → up to 5 brands on one scale → spike vs baseline, share of voice → Google Sheets → email digest |
| `06-tiktok-influencer-research-analytics.json` | tiktok-profile-scraper | Weekly → creator shortlist + competitor accounts → tier, engagement, views vs followers, cadence, growth since last run, score → Google Sheets → Slack |

Import in n8n: *Workflows > Import from File*. Then create a **Header Auth** credential with name `Authorization` and value `Bearer <YOUR_APIFY_TOKEN>`, select it in the Apify HTTP Request nodes, and connect Google Sheets / Slack / SMTP / Telegram credentials. Each workflow has a setup note on the canvas and a manual trigger for testing.

## MCP (AI agents)

Copy-paste config for Claude Desktop (`claude_desktop_config.json`) or Cursor (`.cursor/mcp.json`). It uses the hosted Apify MCP server, so all five Actors become tools for your agent:

```json
{
  "mcpServers": {
    "apify": {
      "url": "https://mcp.apify.com/?tools=mersey-data/verified-b2b-leads,mersey-data/linkedin-jobs-scraper,mersey-data/google-trends-bulk-scraper,mersey-data/tiktok-profile-scraper,mersey-data/telegram-channel-scraper",
      "headers": { "Authorization": "Bearer YOUR_APIFY_TOKEN" }
    }
  }
}
```

**Claude Desktop (local server)** – copy [`mcp/claude_desktop_config.json`](mcp/claude_desktop_config.json) into your Claude Desktop config:

```json
{
  "mcpServers": {
    "apify": {
      "command": "npx",
      "args": ["-y", "@apify/actors-mcp-server", "--actors", "mersey-data/verified-b2b-leads,mersey-data/linkedin-jobs-scraper,mersey-data/google-trends-bulk-scraper,mersey-data/tiktok-profile-scraper,mersey-data/telegram-channel-scraper"],
      "env": { "APIFY_TOKEN": "YOUR_APIFY_TOKEN" }
    }
  }
}
```

**Cursor (hosted server)** – add [`mcp/cursor_mcp.json`](mcp/cursor_mcp.json) to `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "apify": {
      "url": "https://mcp.apify.com/?tools=mersey-data/verified-b2b-leads,mersey-data/linkedin-jobs-scraper,mersey-data/google-trends-bulk-scraper,mersey-data/tiktok-profile-scraper,mersey-data/telegram-channel-scraper",
      "headers": { "Authorization": "Bearer YOUR_APIFY_TOKEN" }
    }
  }
}
```

**LangChain** – [`mcp/langchain_mcp.py`](mcp/langchain_mcp.py) loads the same Actors as LangChain tools through `langchain-mcp-adapters`.

See the [Apify MCP docs](https://docs.apify.com/platform/integrations/mcp) for current client instructions.

## Responsible use

Collect only public data, respect the terms of the source sites and applicable law (including GDPR / PECR for contacting businesses or people), and keep API tokens out of shared code.

## License

MIT – see [LICENSE](LICENSE).
