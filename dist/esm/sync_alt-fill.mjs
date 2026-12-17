export const name="sync_alt-fill";
export const id="dl_23a6e524c90cce42479b";
export const url=new URL("../icons/arrows/swap-sync/sync_alt/sync_alt-fill.svg?v=fe143ca675ccf9637552deae019f73a1ecb3a0947c2550a3cef16d794ce5a9ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
