export const name="egg-alt-fill";
export const id="dl_4b8a6675713fb1b7a138";
export const url=new URL("../icons/food-drink/food/egg-alt/egg-alt-fill.svg?v=08b1c217978296f5f8286091fa406b2f649bbf7290bd8f39e6c7e61903dd43b5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
