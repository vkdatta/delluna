export const name="nutrition";
export const id="dl_3da25dc0a0dcbb527dd8";
export const url=new URL("../icons/food-drink/food/nutrition/nutrition.svg?v=f3c41f80fb2c87f0f350f175f5ae7d052b8b02c064db370c5fa8449734869339",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
