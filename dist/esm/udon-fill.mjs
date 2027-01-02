export const name="udon-fill";
export const id="dl_dec092284adb78d77ee4";
export const url=new URL("../icons/food-drink/food/udon/udon-fill.svg?v=168b63e6501eedfba7f8038f67105b6994703d9f552b12fc625fd698806a0e02",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
