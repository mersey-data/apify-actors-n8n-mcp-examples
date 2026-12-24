// Telegram Channel Scraper - https://apify.com/mersey-data/telegram-channel-scraper
// Node.js 18+ (built-in fetch). Run: APIFY_TOKEN=... node telegram-channel-scraper.mjs
import { pathToFileURL } from 'node:url';

const ACTOR = 'mersey-data~telegram-channel-scraper';
const RUN_INPUT = {
  "channels": [
    "cointelegraph"
  ],
  "keywords": [
    "ETF"
  ],
  "dateFrom": "7 days",
  "maxPostsPerChannel": 20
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
    if (r.recordType === 'post') {
      console.log(r.channel, '|', r.publishedAt, '|', r.matchedKeywords, '|', r.postUrl);
    }
  }
  console.error(`${rows.length} rows`);
}
