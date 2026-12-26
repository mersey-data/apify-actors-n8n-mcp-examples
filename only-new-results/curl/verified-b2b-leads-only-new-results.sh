#!/usr/bin/env bash
# Verified B2B Leads - only new leads
# Actor: https://apify.com/mersey-data/verified-b2b-leads?utm_source=github&utm_medium=readme&utm_campaign=apify_examples
#
# onlyNewResults=true makes the Actor remember the companies it already delivered for a
# given dedupeKey (project / client name). Later runs skip those companies before
# scanning and charge only new leads with an email. resetDedupeHistory=true clears
# that history once.
#
# Set your token first (Apify Console > Settings > API & Integrations):
#   export APIFY_TOKEN="YOUR_APIFY_TOKEN"
set -euo pipefail
: "${APIFY_TOKEN:?Set APIFY_TOKEN to YOUR_APIFY_TOKEN first}"

curl -sS -X POST "https://api.apify.com/v2/acts/mersey-data~verified-b2b-leads/run-sync-get-dataset-items?format=json&clean=true&maxTotalChargeUsd=0.50" \
  -H "Authorization: Bearer ${APIFY_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "discoverFromOpenStreetMap": true,
    "businessCategory": "dentist",
    "location": "Manchester",
    "country": "GB",
    "maxLeads": 50,
    "onlyNewResults": true,
    "dedupeKey": "client-a-dentists"
  }'
# Run it again with the same input: companies already delivered are skipped and not charged.
