export const name="exit-to-app-fill";
export const id="dl_9943f2eb6c29babb6494";
export const url=new URL("../icons/mobile/apps/exit-to-app/exit-to-app-fill.svg?v=89f503364950af46bdd8c47b7d55360a06c1e5dd6fd6fc8fa19ac4f03a91ae13",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
