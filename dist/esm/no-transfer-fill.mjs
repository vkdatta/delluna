export const name="no-transfer-fill";
export const id="dl_1a0d9ec65a1aaed6cb88";
export const url=new URL("../icons/ui/status-alerts/no-transfer/no-transfer-fill.svg?v=8ae3c1cf870f399b1e575d515ed94d5e5bd0f0fbaa7e68e7d64cfb7d0df7f08f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
