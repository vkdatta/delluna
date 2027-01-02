export const name="meal-lunch-fill";
export const id="dl_e370c05f8630a9ec5cb1";
export const url=new URL("../icons/food-drink/food/meal-lunch/meal-lunch-fill.svg?v=09d714c1bfa2d6212b49b58ad3b102195f5d9357b559997a69cd3fffa5453716",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
