// LinkedIn Jobs Scraper - only new jobs
// Actor: https://apify.com/mersey-data/linkedin-jobs-scraper?utm_source=github&utm_medium=readme&utm_campaign=apify_examples
//
// onlyNewResults=true: the Actor remembers jobs already delivered for this dedupeKey,
// so later runs return and charge only jobs you have not received before.
//
// Node.js 18+. Run: APIFY_TOKEN="YOUR_APIFY_TOKEN" node linkedin-jobs-only-new-results.mjs
import { pathToFileURL } from 'node:url';

const ACTOR = 'mersey-data~linkedin-jobs-scraper';
const RUN_INPUT = {
  keywords: ['sales development representative'],
  location: 'Manchester, United Kingdom',
  datePosted: 'pastWeek',
  maxJobsPerSearch: 100,
  includeDetails: true,
  onlyNewResults: true,
  dedupeKey: 'client-b-sdr-manchester',
  // resetDedupeHistory: true, // set for one run to clear this history
};

export async function runActor(input, { maxChargeUsd = 0.25, timeoutSecs = 300 } = {}) {
  const token = process.env.APIFY_TOKEN;
  if (!token) throw new Error('Set APIFY_TOKEN to YOUR_APIFY_TOKEN first');
  const url = `https://api.apify.com/v2/acts/${ACTOR}/run-sync-get-dataset-items?format=json&clean=true&timeout=${timeoutSecs}&maxTotalChargeUsd=${maxChargeUsd}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error(`Apify HTTP ${res.status}: ${await res.text()}`);
  return res.json();
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const rows = await runActor(RUN_INPUT);
  for (const r of rows) {
    if (r.recordType === 'job') console.log(r.companyName, '|', r.title, '|', r.location, '|', r.url);
  }
  console.error(`${rows.length} new rows`);
}
