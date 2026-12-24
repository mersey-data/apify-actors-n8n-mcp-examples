"""Verified B2B Leads - https://apify.com/mersey-data/verified-b2b-leads

Runs the Actor synchronously and prints the dataset rows.
pip install requests
export APIFY_TOKEN=...
"""
import os
import sys
import requests

ACTOR = "mersey-data~verified-b2b-leads"
RUN_INPUT = {
  "websites": [
    "https://baycliffdentalsurgery.co.uk",
    "https://satchellmoransolicitors.com/"
  ],
  "enrichCompaniesHouse": True,
}


def run_actor(run_input, max_charge_usd=0.20, timeout_secs=300):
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
        if r.get('email'):
            print(r.get('companyName'), '|', r.get('email'), '|', r.get('verificationStatus'), '|', ', '.join(r.get('phones') or []))
    print(f"{len(rows)} rows", file=sys.stderr)
