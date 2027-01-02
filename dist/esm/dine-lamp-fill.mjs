export const name="dine-lamp-fill";
export const id="dl_59e6a7e78219885dd6e6";
export const url=new URL("../icons/food-drink/food/dine-lamp/dine-lamp-fill.svg?v=5de3aa061643621da8194f51d7a9a35e690f3fe18553d5c10405e710fbba31cb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
