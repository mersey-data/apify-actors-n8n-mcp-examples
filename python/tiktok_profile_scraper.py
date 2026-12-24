"""TikTok Profile Scraper - https://apify.com/mersey-data/tiktok-profile-scraper

Runs the Actor synchronously and prints the dataset rows.
pip install requests
export APIFY_TOKEN=...
"""
import os
import sys
import requests

ACTOR = "mersey-data~tiktok-profile-scraper"
RUN_INPUT = {
  "profiles": [
    "sephora",
    "adidas",
    "puma"
  ],
  "includeRecentVideos": true,
  "includeVideoDetails": true,
  "maxRecentVideos": 10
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
        if r.get('recordType') == 'profile':
            print('@' + str(r.get('username')), '|', r.get('followers'), 'followers | avg recent views', r.get('recentAvgViews'), '| engagement %', r.get('recentEngagementRatePct'))
    print(f"{len(rows)} rows", file=sys.stderr)
