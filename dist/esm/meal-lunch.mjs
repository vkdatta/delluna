export const name="meal-lunch";
export const id="dl_f3aac02d470530e77d09";
export const url=new URL("../icons/food-drink/food/meal-lunch/meal-lunch.svg?v=f8498280e03aa1ec3d5c94c48921a735765ff655f66f1968ba926775c66f9413",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
