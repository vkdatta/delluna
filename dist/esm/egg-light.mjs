export const name="egg-light";
export const id="dl_af07d635c21f4fd09f00";
export const url=new URL("../icons/food-drink/food/egg/egg-light.svg?v=015d25137f3623f7676e3ad1143562931a99a78843322bd1ec5021b2783adf73",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
