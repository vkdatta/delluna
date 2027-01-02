export const name="sync-fill";
export const id="dl_97e65f1f070abb45b755";
export const url=new URL("../icons/arrows/swap-sync/sync/sync-fill.svg?v=a0954a79d88b191b953590e6be9d3e204acb1fa89951a5c1723a0e68c76b13e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
