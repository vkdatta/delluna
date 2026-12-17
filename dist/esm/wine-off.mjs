export const name="wine-off";
export const id="dl_b9195bad052b40d081c6";
export const url=new URL("../icons/food-drink/drinks/wine-off/wine-off.svg?v=c1ef2539fb855140ab16dfaadc88445dbf35795ffe3ccbaaa50d21aaef61123b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
