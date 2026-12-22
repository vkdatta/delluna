export const name="cheese-fill";
export const id="dl_37bea35e969643ea989a";
export const url=new URL("../icons/food-drink/food/cheese/cheese-fill.svg?v=b3920acbfaa3538e22701bab62733e16985db482fa5ad41f8b7588ca094c3e06",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
