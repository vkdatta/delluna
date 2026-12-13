export const name="brandy-bold";
export const id="dl_53b98cb1d1894c12bf67";
export const url=new URL("../icons/food-drink/drinks/brandy/brandy-bold.svg?v=6258a560f1388b3c8386bd2de7c58037cde1eeda398765d890fe8899fe99f555",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
