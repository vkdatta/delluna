export const name="soup-kitchen";
export const id="dl_6dd1ecba460afac5d996";
export const url=new URL("../icons/food-drink/food/soup-kitchen/soup-kitchen.svg?v=e24d2a29ea0a912629fd0363af2b2da0757f80291968cae9128e88315426a12f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
