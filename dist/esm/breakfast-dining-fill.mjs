export const name="breakfast-dining-fill";
export const id="dl_12ff52970e710d4cb83b";
export const url=new URL("../icons/food-drink/food/breakfast-dining/breakfast-dining-fill.svg?v=82c12e12af41a442447840370774d1685a80c51fdc526cd1a23985d0d2743f01",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
