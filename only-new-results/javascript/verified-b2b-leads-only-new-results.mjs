// Verified B2B Leads - only new leads
// Actor: https://apify.com/mersey-data/verified-b2b-leads?utm_source=github&utm_medium=readme&utm_campaign=apify_examples
//
// onlyNewResults=true: the Actor remembers companies already delivered for this dedupeKey,
// skips them before scanning, and charges only new leads with an email.
//
// Node.js 18+. Run: APIFY_TOKEN="YOUR_APIFY_TOKEN" node verified-b2b-leads-only-new-results.mjs
import { pathToFileURL } from 'node:url';

const ACTOR = 'mersey-data~verified-b2b-leads';
const RUN_INPUT = {
  discoverFromOpenStreetMap: true,
  businessCategory: 'dentist',
  location: 'Manchester',
  country: 'GB',
  maxLeads: 50,
  onlyNewResults: true,
  dedupeKey: 'client-a-dentists',
  // resetDedupeHistory: true, // set for one run to clear this history
};

export async function runActor(input, { maxChargeUsd = 0.5, timeoutSecs = 300 } = {}) {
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
  for (const r of rows) console.log(r.companyName, '|', r.email, '|', r.website);
  console.error(`${rows.length} new rows`);
}
