export const name="cherries-light";
export const id="dl_19b0f326dfa34c8491cb";
export const url=new URL("../icons/food-drink/food/cherries/cherries-light.svg?v=0802035586d6b446cce3655d40e962c65419893500fe1e0274d29d20954a8956",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
