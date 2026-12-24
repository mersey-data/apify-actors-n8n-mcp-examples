// TikTok Profile Scraper - https://apify.com/mersey-data/tiktok-profile-scraper
// Node.js 18+ (built-in fetch). Run: APIFY_TOKEN=... node tiktok-profile-scraper.mjs
import { pathToFileURL } from 'node:url';

const ACTOR = 'mersey-data~tiktok-profile-scraper';
const RUN_INPUT = {
  "profiles": [
    "sephora",
    "adidas",
    "puma"
  ],
  "includeRecentVideos": true,
  "includeVideoDetails": true,
  "maxRecentVideos": 10
};

export async function runActor(input, { maxChargeUsd = 0.05, timeoutSecs = 300 } = {}) {
  const url = `https://api.apify.com/v2/acts/${ACTOR}/run-sync-get-dataset-items?format=json&clean=true&timeout=${timeoutSecs}&maxTotalChargeUsd=${maxChargeUsd}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.APIFY_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error(`Apify HTTP ${res.status}: ${await res.text()}`);
  return res.json();
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const rows = await runActor(RUN_INPUT);
  for (const r of rows) {
    if (r.recordType === 'profile') {
      console.log('@' + r.username, '|', r.followers, 'followers | avg recent views', r.recentAvgViews, '| engagement %', r.recentEngagementRatePct);
    }
  }
  console.error(`${rows.length} rows`);
}
