// Verified B2B Leads - https://apify.com/mersey-data/verified-b2b-leads
// Node.js 18+ (built-in fetch). Run: APIFY_TOKEN=... node verified-b2b-leads.mjs
import { pathToFileURL } from 'node:url';

const ACTOR = 'mersey-data~verified-b2b-leads';
const RUN_INPUT = {
  "websites": [
    "https://baycliffdentalsurgery.co.uk",
    "https://satchellmoransolicitors.com/"
  ],
  "enrichCompaniesHouse": true
};

export async function runActor(input, { maxChargeUsd = 0.20, timeoutSecs = 300 } = {}) {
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
    if (r.email) {
      console.log(r.companyName, '|', r.email, '|', r.verificationStatus, '|', (r.phones || []).join(', '));
    }
  }
  console.error(`${rows.length} rows`);
}
