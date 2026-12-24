#!/usr/bin/env bash
# Telegram Channel Scraper - https://apify.com/mersey-data/telegram-channel-scraper
# Requires: APIFY_TOKEN environment variable (Apify Console > Settings > API & Integrations)
set -euo pipefail
: "${APIFY_TOKEN:?Set APIFY_TOKEN first}"

curl -sS -X POST "https://api.apify.com/v2/acts/mersey-data~telegram-channel-scraper/run-sync-get-dataset-items?format=json&clean=true&maxTotalChargeUsd=0.05" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"channels": ["cointelegraph"], "keywords": ["ETF"], "dateFrom": "7 days", "maxPostsPerChannel": 20}'
