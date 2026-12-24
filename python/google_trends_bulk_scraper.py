"""Google Trends Bulk Scraper - https://apify.com/mersey-data/google-trends-bulk-scraper

Runs the Actor synchronously and prints the dataset rows.
pip install requests
export APIFY_TOKEN=...
"""
import os
import sys
import requests

ACTOR = "mersey-data~google-trends-bulk-scraper"
RUN_INPUT = {
  "searchTerms": [
    "portable blender",
    "nike, adidas, puma"
  ],
  "geos": [
    "GB",
    "US"
  ],
  "timeRange": "today 3-m"
}


def run_actor(run_input, max_charge_usd=0.05, timeout_secs=300):
    """Run the Actor and return its dataset items. HTTP 408 means the run exceeded the sync limit."""
    url = (
        f"https://api.apify.com/v2/acts/{ACTOR}/run-sync-get-dataset-items"
        f"?format=json&clean=true&timeout={timeout_secs}&maxTotalChargeUsd={max_charge_usd}"
    )
    resp = requests.post(
        url,
        headers={"Authorization": f"Bearer {os.environ['APIFY_TOKEN']}"},
        json=run_input,
        timeout=timeout_secs + 10,
    )
    resp.raise_for_status()
    return resp.json()


if __name__ == "__main__":
    rows = run_actor(RUN_INPUT)
    for r in rows:
        if r.get('status') == 'ok':
            print(r.get('searchTerm'), '|', r.get('geo'), '|', r.get('trendDirection'), '|', r.get('trendChangePct'), '| rising:', r.get('topRisingQuery'), r.get('topRisingGrowth'))
    print(f"{len(rows)} rows", file=sys.stderr)
