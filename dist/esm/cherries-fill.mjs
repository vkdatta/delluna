export const name="cherries-fill";
export const id="dl_48d6d8c278f64ecc8e32";
export const url=new URL("../icons/food-drink/food/cherries/cherries-fill.svg?v=01a5e440db7aebd19b5e0bfdc7cd18b872b57d1614968b4406a98b8c115650c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
