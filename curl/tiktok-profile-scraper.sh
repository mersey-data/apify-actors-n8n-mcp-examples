#!/usr/bin/env bash
# TikTok Profile Scraper - https://apify.com/mersey-data/tiktok-profile-scraper
# Requires: APIFY_TOKEN environment variable (Apify Console > Settings > API & Integrations)
set -euo pipefail
: "${APIFY_TOKEN:?Set APIFY_TOKEN first}"

curl -sS -X POST "https://api.apify.com/v2/acts/mersey-data~tiktok-profile-scraper/run-sync-get-dataset-items?format=json&clean=true&maxTotalChargeUsd=0.05" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"profiles": ["sephora", "adidas", "puma"], "includeRecentVideos": true, "includeVideoDetails": true, "maxRecentVideos": 10}'
