export const name="brandy-duotone";
export const id="dl_1f92b49bafc2445daf4e";
export const url=new URL("../icons/food-drink/drinks/brandy/brandy-duotone.svg?v=7f0dc953f581000a070ffe15bb2ba2fb07a5231f1959967f77a5ef21d0a6e468",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
