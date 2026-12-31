export const name="pint-glass-duotone";
export const id="dl_79cdb4ca31df4de095a4";
export const url=new URL("../icons/food-drink/drinks/pint-glass/pint-glass-duotone.svg?v=4e4716c5bbb9df1e18a116bd78e5e3c47a7fd5d29fb29498761f0590819cc758",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
