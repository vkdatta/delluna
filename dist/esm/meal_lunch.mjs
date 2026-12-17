export const name="meal_lunch";
export const id="dl_f3aac02d470530e77d09";
export const url=new URL("../icons/food-drink/food/meal_lunch/meal_lunch.svg?v=f69bf35e06023fd3047d978061c19dede3dc33bcf36d90b6e6db06b15aaa8366",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
