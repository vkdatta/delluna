export const name="storm-fill";
export const id="dl_78bee84e9c62c48c40b2";
export const url=new URL("../icons/nature/weather/storm/storm-fill.svg?v=7691684909486e7d9868dbb527a7cd6353f47fa0e90b0d53c3a3eaaf80dfb8c6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
