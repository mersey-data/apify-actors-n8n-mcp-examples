"""Verified B2B Leads - only new leads.
Actor: https://apify.com/mersey-data/verified-b2b-leads?utm_source=github&utm_medium=readme&utm_campaign=apify_examples

onlyNewResults=true: the Actor remembers companies already delivered for this dedupeKey,
skips them before scanning, and charges only new leads with an email.

pip install requests
export APIFY_TOKEN="YOUR_APIFY_TOKEN"
python verified_b2b_leads_only_new_results.py
"""
import os
import sys
import requests

ACTOR = "mersey-data~verified-b2b-leads"
RUN_INPUT = {
    "discoverFromOpenStreetMap": True,
    "businessCategory": "dentist",
    "location": "Manchester",
    "country": "GB",
    "maxLeads": 50,
    "onlyNewResults": True,
    "dedupeKey": "client-a-dentists",
    # "resetDedupeHistory": True,  # uncomment for one run to clear this history
}


def run_actor(run_input, max_charge_usd=0.50, timeout_secs=300):
    token = os.environ.get("APIFY_TOKEN")
    if not token:
        sys.exit("Set APIFY_TOKEN to YOUR_APIFY_TOKEN first")
    url = (
        f"https://api.apify.com/v2/acts/{ACTOR}/run-sync-get-dataset-items"
        f"?format=json&clean=true&timeout={timeout_secs}&maxTotalChargeUsd={max_charge_usd}"
    )
    resp = requests.post(url, headers={"Authorization": f"Bearer {token}"}, json=run_input, timeout=timeout_secs + 10)
    resp.raise_for_status()
    return resp.json()


if __name__ == "__main__":
    rows = run_actor(RUN_INPUT)
    for r in rows:
        print(r.get("companyName"), "|", r.get("email"), "|", r.get("website"))
    print(f"{len(rows)} new rows", file=sys.stderr)
