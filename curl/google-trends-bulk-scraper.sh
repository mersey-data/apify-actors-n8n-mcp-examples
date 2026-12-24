#!/usr/bin/env bash
# Google Trends Bulk Scraper - https://apify.com/mersey-data/google-trends-bulk-scraper
# Requires: APIFY_TOKEN environment variable (Apify Console > Settings > API & Integrations)
set -euo pipefail
: "${APIFY_TOKEN:?Set APIFY_TOKEN first}"

curl -sS -X POST "https://api.apify.com/v2/acts/mersey-data~google-trends-bulk-scraper/run-sync-get-dataset-items?format=json&clean=true&maxTotalChargeUsd=0.05" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"searchTerms": ["portable blender", "nike, adidas, puma"], "geos": ["GB", "US"], "timeRange": "today 3-m"}'
