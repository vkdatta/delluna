export const name="receipt-x-fill";
export const id="dl_8a4c2f5ef33240fa809a";
export const url=new URL("../icons/files-storage/documents-notes/receipt-x/receipt-x-fill.svg?v=eee1a881d4998b81a7f473fd0a72191e766dd13c9341d997a9bc22aa88867574",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
