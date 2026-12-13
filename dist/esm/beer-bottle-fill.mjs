export const name="beer-bottle-fill";
export const id="dl_e9f45b8af8ee461fa6b1";
export const url=new URL("../icons/food-drink/drinks/beer-bottle/beer-bottle-fill.svg?v=2e0540ec6408ba55ab57af16515bd15a0b27b5ccf7df69de8b1f21c4ec7d5351",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
