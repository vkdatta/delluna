export const name="japanese-flag";
export const id="dl_f3e834882e72f4367b13";
export const url=new URL("../icons/food-drink/food/japanese-flag/japanese-flag.svg?v=255d45b57613f357861e84be27177b5576b8dbaa359543837d175612b3fdc096",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
