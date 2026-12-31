export const name="popcorn";
export const id="dl_e8b767419b16409091b9";
export const url=new URL("../icons/food-drink/food/popcorn/popcorn.svg?v=4e4d05a57b2f9f0980ec80138b18fec7aa86a1a4a8d69cf4bdbbfd7c18d0b971",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
