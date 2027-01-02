export const name="sync";
export const id="dl_cb817ce23cfa5d8fcae1";
export const url=new URL("../icons/arrows/swap-sync/sync/sync.svg?v=0d7b7f0f7d07a34fb29e24da90d76a27631bd92a1f0bd31fce607a7984da2f6f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
