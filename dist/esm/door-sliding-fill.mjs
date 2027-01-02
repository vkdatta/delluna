export const name="door-sliding-fill";
export const id="dl_00c280a72cd7f791e68e";
export const url=new URL("../icons/smart-home/doors-windows-furniture/door-sliding/door-sliding-fill.svg?v=707cebeff612ef100652f2f90069b53ca6e2e256abdbef6d8a50787ce08950ae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
