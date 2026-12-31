export const name="fire-truck-fill";
export const id="dl_8295a8fe3e3646d89920";
export const url=new URL("../icons/transport/cars-road/fire-truck/fire-truck-fill.svg?v=fa9de3d7284394604598b7971cd399e05de53295d072790b5f2f4c175e164c64",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
