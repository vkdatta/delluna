export const name="camping";
export const id="dl_5180eb788bc1a889a234";
export const url=new URL("../icons/leisure/travel-hospitality/camping/camping.svg?v=cabae83d5c5c0e08c0d6f32629cddec943bfe42c0cd58f291c3a5916c5618709",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
