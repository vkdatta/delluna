export const name="takeout_dining_2-fill";
export const id="dl_2b55d209693c29a4c1ef";
export const url=new URL("../icons/food-drink/food/takeout_dining_2/takeout_dining_2-fill.svg?v=980cd573e36b4d9cb53ffec004a77f57dc31f78101900c90be6b4a4a5f3dfe1c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
