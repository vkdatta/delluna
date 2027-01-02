export const name="lunch-dining-fill";
export const id="dl_d80cfe4973108e5ecdc7";
export const url=new URL("../icons/food-drink/food/lunch-dining/lunch-dining-fill.svg?v=0499963f00a2635285aa78f46b1774e3f76b1a1358d90a2377d68cab6bdfde03",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
