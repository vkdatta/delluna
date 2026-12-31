export const name="soup";
export const id="dl_d436fd63b23a4f62a3b7";
export const url=new URL("../icons/food-drink/food/soup/soup.svg?v=3e6ca7caac31e83c5677b8ad4eb136d18e9c62f604ac0e3fae8820695ed8cb69",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
