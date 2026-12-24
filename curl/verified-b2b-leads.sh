#!/usr/bin/env bash
# Verified B2B Leads - https://apify.com/mersey-data/verified-b2b-leads
# Requires: APIFY_TOKEN environment variable (Apify Console > Settings > API & Integrations)
set -euo pipefail
: "${APIFY_TOKEN:?Set APIFY_TOKEN first}"

curl -sS -X POST "https://api.apify.com/v2/acts/mersey-data~verified-b2b-leads/run-sync-get-dataset-items?format=json&clean=true&maxTotalChargeUsd=0.20" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"websites": ["https://baycliffdentalsurgery.co.uk", "https://satchellmoransolicitors.com/"], "enrichCompaniesHouse": true}'
