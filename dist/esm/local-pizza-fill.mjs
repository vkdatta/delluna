export const name="local-pizza-fill";
export const id="dl_d0f0c585a4347480e466";
export const url=new URL("../icons/food-drink/food/local-pizza/local-pizza-fill.svg?v=5c17b391ee1a81909b1b24b6ed6a9885bf28e441ef940b6d44e39f3973270298",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
