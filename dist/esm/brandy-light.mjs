export const name="brandy-light";
export const id="dl_471320c1f94445a6ad03";
export const url=new URL("../icons/food-drink/drinks/brandy/brandy-light.svg?v=0cbfadccba2ed5d9116e6e8d8ad0b5ce81c6777d00e91ec057a8e592b7634d40",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
