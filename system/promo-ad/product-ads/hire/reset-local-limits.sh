#!/bin/bash
# Clears the demo's hourly limits (sandboxes and applications per network) in the LOCAL dev database only
# (the one `npm run dev:local` keeps in the hiring repo's .local/pgdata, port 54329), so the ad can be rendered several times.
# use: reset-local-limits.sh <path to the meridian-hiring-api checkout>
cd "${1:?hiring repo path}" && node --input-type=module -e "
import postgres from 'postgres';
const sql=postgres('postgres://postgres:postgres@localhost:54329/postgres');
const r=await sql\`delete from hire.rate_limit_counters where bucket like 'sandbox:%' or bucket like 'public:%' or bucket like 'company:%'\`;
console.log('cleared',r.count,'local limit counters');await sql.end();"
