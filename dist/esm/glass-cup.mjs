export const name="glass-cup";
export const id="dl_15d984c301727051d2b2";
export const url=new URL("../icons/food-drink/drinks/glass-cup/glass-cup.svg?v=fe6208db611fe9ab965c183d02ff9550577e52e967c252a1ff5d05f0d8f958e9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
