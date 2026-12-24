# MCP setup for the mersey-data Actors

The Apify MCP server lets AI agents (Claude Desktop, Cursor, LangChain, and others) discover and run Actors as tools.

- `claude_desktop_config.json` – local server via `npx @apify/actors-mcp-server`, limited to the five mersey-data Actors.
- `claude_desktop_remote_config.json` – hosted server `https://mcp.apify.com` through `mcp-remote`.
- `cursor_mcp.json` – hosted server for Cursor.
- `langchain_mcp.py` – loads the Actors as LangChain tools.

The `tools` / `--actors` parameter restricts the server to these Actors:

```
mersey-data/verified-b2b-leads,mersey-data/linkedin-jobs-scraper,mersey-data/google-trends-bulk-scraper,mersey-data/tiktok-profile-scraper,mersey-data/telegram-channel-scraper
```

Example prompts:

- "Find dentists in Manchester with a verified email and export company name, email, phone and directors." (verified-b2b-leads)
- "Which UK companies posted sales operations jobs in the past week? Group them by company." (linkedin-jobs-scraper)
- "Compare Google Trends interest for portable blender in the US over the last 3 months and list breakout related queries." (google-trends-bulk-scraper)
- "Compare engagement rate and average recent views for these TikTok creators: ..." (tiktok-profile-scraper)
- "Show posts from the last 24 hours in these Telegram channels that mention listing or ETF." (telegram-channel-scraper)

Reference: https://docs.apify.com/platform/integrations/mcp
