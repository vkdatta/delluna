export const name="candy-cane";
export const id="dl_d2e4a0377c664e2da9b3";
export const url=new URL("../icons/food-drink/food/candy-cane/candy-cane.svg?v=94a9f9cab3c5d9b53729d390151cec94b28187709ffd1d936562ee815d1cc02a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
