export const name="water-bottle";
export const id="dl_cd0feb88b4c05eb3f2c7";
export const url=new URL("../icons/food-drink/drinks/water-bottle/water-bottle.svg?v=4b28f889a74ab02c2ac7dd594b04bc0e3172c14225a09bce19b03d0be1f7c708",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
