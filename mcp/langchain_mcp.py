"""Use the mersey-data Apify Actors as tools from LangChain through the Apify MCP server.

pip install langchain-mcp-adapters langchain langgraph
export APIFY_TOKEN=...

Docs: https://docs.apify.com/platform/integrations/mcp
"""
import asyncio
import os

from langchain_mcp_adapters.client import MultiServerMCPClient

TOOLS = ",".join([
    "mersey-data/verified-b2b-leads",
    "mersey-data/linkedin-jobs-scraper",
    "mersey-data/google-trends-bulk-scraper",
    "mersey-data/tiktok-profile-scraper",
    "mersey-data/telegram-channel-scraper",
])


async def main():
    client = MultiServerMCPClient({
        "apify": {
            "transport": "streamable_http",
            "url": f"https://mcp.apify.com/?tools={TOOLS}",
            "headers": {"Authorization": f"Bearer {os.environ['APIFY_TOKEN']}"},
        }
    })
    tools = await client.get_tools()
    for t in tools:
        print(t.name, "-", (t.description or "").splitlines()[0][:100])

    # Example: call one Actor tool directly (tool names follow the Actor name).
    b2b = next((t for t in tools if "verified-b2b-leads" in t.name), None)
    if b2b:
        result = await b2b.ainvoke({"websites": ["https://baycliffdentalsurgery.co.uk"]})
        print(str(result)[:1500])


if __name__ == "__main__":
    asyncio.run(main())
