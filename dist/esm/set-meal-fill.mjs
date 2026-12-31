export const name="set-meal-fill";
export const id="dl_5b0b09e9e6d301075203";
export const url=new URL("../icons/food-drink/food/set-meal/set-meal-fill.svg?v=3686b3b6836fe41dacb7bfc4207371cd9c55d7890a426f5b3487b415ba89cbd8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
