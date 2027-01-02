export const name="receipt-long-fill";
export const id="dl_cc90b80d1e90a7062e6f";
export const url=new URL("../icons/files-storage/documents-notes/receipt-long/receipt-long-fill.svg?v=05a9282ea8b384a5112a21df97f3a0b127434e64d4c43699a5f11c5997a13104",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
