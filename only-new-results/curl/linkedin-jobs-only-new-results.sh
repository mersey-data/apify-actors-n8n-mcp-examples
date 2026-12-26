#!/usr/bin/env bash
# LinkedIn Jobs Scraper - only new jobs
# Actor: https://apify.com/mersey-data/linkedin-jobs-scraper?utm_source=github&utm_medium=readme&utm_campaign=apify_examples
#
# onlyNewResults=true makes the Actor remember the jobs it already delivered for a
# given dedupeKey (project / client name). Later runs return and charge only jobs
# you have not received before. resetDedupeHistory=true clears that history once.
#
# Set your token first (Apify Console > Settings > API & Integrations):
#   export APIFY_TOKEN="YOUR_APIFY_TOKEN"
set -euo pipefail
: "${APIFY_TOKEN:?Set APIFY_TOKEN to YOUR_APIFY_TOKEN first}"

curl -sS -X POST "https://api.apify.com/v2/acts/mersey-data~linkedin-jobs-scraper/run-sync-get-dataset-items?format=json&clean=true&maxTotalChargeUsd=0.25" \
  -H "Authorization: Bearer ${APIFY_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "keywords": ["sales development representative"],
    "location": "Manchester, United Kingdom",
    "datePosted": "pastWeek",
    "maxJobsPerSearch": 100,
    "includeDetails": true,
    "onlyNewResults": true,
    "dedupeKey": "client-b-sdr-manchester"
  }'
# Run it again with the same input: jobs already delivered are skipped and not charged.
