"""LinkedIn Jobs Scraper - only new jobs.
Actor: https://apify.com/mersey-data/linkedin-jobs-scraper?utm_source=github&utm_medium=readme&utm_campaign=apify_examples

onlyNewResults=true: the Actor remembers jobs already delivered for this dedupeKey,
so later runs return and charge only jobs you have not received before.

pip install requests
export APIFY_TOKEN="YOUR_APIFY_TOKEN"
python linkedin_jobs_only_new_results.py
"""
import os
import sys
import requests

ACTOR = "mersey-data~linkedin-jobs-scraper"
RUN_INPUT = {
    "keywords": ["sales development representative"],
    "location": "Manchester, United Kingdom",
    "datePosted": "pastWeek",
    "maxJobsPerSearch": 100,
    "includeDetails": True,
    "onlyNewResults": True,
    "dedupeKey": "client-b-sdr-manchester",
    # "resetDedupeHistory": True,  # uncomment for one run to clear this history
}


def run_actor(run_input, max_charge_usd=0.25, timeout_secs=300):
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
        if r.get("recordType") == "job":
            print(r.get("companyName"), "|", r.get("title"), "|", r.get("location"), "|", r.get("url"))
    print(f"{len(rows)} new rows", file=sys.stderr)
