// LinkedIn Jobs Scraper - https://apify.com/mersey-data/linkedin-jobs-scraper
// Node.js 18+ (built-in fetch). Run: APIFY_TOKEN=... node linkedin-jobs-scraper.mjs
import { pathToFileURL } from 'node:url';

const ACTOR = 'mersey-data~linkedin-jobs-scraper';
const RUN_INPUT = {
  "keywords": [
    "sales operations"
  ],
  "location": "United Kingdom",
  "datePosted": "pastWeek",
  "includeDetails": true,
  "maxJobsPerSearch": 25
};

export async function runActor(input, { maxChargeUsd = 0.10, timeoutSecs = 300 } = {}) {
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
    if (r.recordType === 'job') {
      console.log(r.companyName, '|', r.title, '|', r.location, '|', r.postedDate, '|', r.url);
    }
  }
  console.error(`${rows.length} rows`);
}
