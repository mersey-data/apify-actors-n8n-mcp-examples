#!/usr/bin/env bash
# LinkedIn Jobs Scraper - https://apify.com/mersey-data/linkedin-jobs-scraper
# Requires: APIFY_TOKEN environment variable (Apify Console > Settings > API & Integrations)
set -euo pipefail
: "${APIFY_TOKEN:?Set APIFY_TOKEN first}"

curl -sS -X POST "https://api.apify.com/v2/acts/mersey-data~linkedin-jobs-scraper/run-sync-get-dataset-items?format=json&clean=true&maxTotalChargeUsd=0.10" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"keywords": ["sales operations"], "location": "United Kingdom", "datePosted": "pastWeek", "includeDetails": true, "maxJobsPerSearch": 25}'
