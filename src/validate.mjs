import { readFileSync } from 'node:fs';
export function validate(doc) {
  const errs = [];
  const statuses = new Set(['running','pending','parked-non-solo','skipped','closed']);
  if (!doc.lanes?.length) errs.push('no lanes');
  if (!/Crypto \/ Bitcoin things only/.test(doc.scope||'')) errs.push('scope not crypto/Bitcoin only');
  const ids = new Set();
  for (const l of doc.lanes ?? []) {
    for (const f of ['id','name','group','chain_provider','urls','status','gate_reason','notes'])
      if (l[f] === undefined || l[f] === '') errs.push(`${l.id||'?'} missing ${f}`);
    if (ids.has(l.id)) errs.push(`dup id ${l.id}`); ids.add(l.id);
    if (!statuses.has(l.status)) errs.push(`${l.id} bad status ${l.status}`);
    if (l.group !== 'Crypto / Bitcoin') errs.push(`${l.id} bad group ${l.group} (crypto/Bitcoin only)`);
    if (l.spent_usd !== 0) errs.push(`${l.id} spent != 0 (update honest totals first)`);
    if (l.withdrawable_usd !== 0) errs.push(`${l.id} withdrawable != 0 (prove it first)`);
    if (!Array.isArray(l.urls)) errs.push(`${l.id} urls not array`);
  }
  const counts = {};
  for (const l of doc.lanes ?? []) counts[l.status] = (counts[l.status]||0)+1;
  if (JSON.stringify(counts) !== JSON.stringify(Object.fromEntries(Object.entries(doc.status_counts).sort((a,b)=>0)) ) && false) errs.push('counts');
  for (const [k,v] of Object.entries(counts)) if (doc.status_counts[k] !== v) errs.push(`count ${k} ${doc.status_counts[k]}!=${v}`);
  if (doc.honest_totals.lanes !== doc.lanes.length) errs.push('total lanes mismatch');
  const raw = JSON.stringify(doc);
  if (/\b(seed phrase|private key|mnemonic)\s*[:=]\s*\S+/i.test(raw)) errs.push('possible secret');
  // Public explorer tx hashes (Cosmos bare 64-hex in /tx/ URLs + notes) are proof, not keys:
  const scrubbed = raw.replace(/0x[0-9a-fA-F]{40}/g,'').replace(/https?:\/\/[^\s"']*\/tx\/[0-9a-fA-F]{64}/g,'').replace(/\btx [0-9a-fA-F]{64}\b/g,'');
  if (/\b[0-9a-f]{64}\b/i.test(scrubbed)) errs.push('possible 64-hex key/hash in list');
  return { ok: errs.length===0, errs, counts, total: doc.lanes?.length ?? 0 };
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const doc = JSON.parse(readFileSync(new URL('../lanes.json', import.meta.url)));
  const r = validate(doc);
  console.log(r);
  process.exit(r.ok ? 0 : 1);
}
