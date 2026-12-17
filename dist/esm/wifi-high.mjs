export const name="wifi-high";
export const id="dl_bad10f95ce0649c7a3ee";
export const url=new URL("../icons/wifi-high/wifi-high.svg?v=9f945c93d3aee331befff5b5ccb48f28428c2c3cadfad20f1454c3dff8ea1c22",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
