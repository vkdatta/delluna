export const name="bakery-dining-fill";
export const id="dl_0f0cd6d335da465c14aa";
export const url=new URL("../icons/food-drink/food/bakery-dining/bakery-dining-fill.svg?v=22fed4a37b54acce05ca8a146f94e75b769981fde516c17c2b2a3e1db7c4f7c9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
