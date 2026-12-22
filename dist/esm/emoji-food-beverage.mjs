export const name="emoji-food-beverage";
export const id="dl_4335dc4022b150adf1f0";
export const url=new URL("../icons/food-drink/drinks/emoji-food-beverage/emoji-food-beverage.svg?v=fcc546d13e00850c3cc408adf72b6818b1216f0451d416bb2584c09459fb46f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
