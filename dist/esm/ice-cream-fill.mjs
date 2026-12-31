export const name="ice-cream-fill";
export const id="dl_6cc97e09cf5a4602b571";
export const url=new URL("../icons/food-drink/food/ice-cream/ice-cream-fill.svg?v=7530619ab9f9c941c79a4f32de2dabafab4a3ad2e737520c0d17806ba5518107",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
