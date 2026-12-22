export const name="coffee-bean-duotone";
export const id="dl_c58c48c9041d4aff953b";
export const url=new URL("../icons/food-drink/drinks/coffee-bean/coffee-bean-duotone.svg?v=6db408580f758512f84876d190a03124ba01cbb89aeb36293fa0a4dbb179855e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
