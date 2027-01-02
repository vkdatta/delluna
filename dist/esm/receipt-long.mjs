export const name="receipt-long";
export const id="dl_e8488ee38fe2b0f2966c";
export const url=new URL("../icons/files-storage/documents-notes/receipt-long/receipt-long.svg?v=e87c5e6850a1b01dc13bba8524fd19e84793c4906c082277879c551135e282e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
