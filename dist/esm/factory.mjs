export const name="factory";
export const id="dl_2e2f972cae464be0bdc8";
export const url=new URL("../icons/maps-places/buildings/factory/factory.svg?v=7959d0b1ebc99fcf5f2933349904eb973b127fade076693aba97f109f6f128d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
