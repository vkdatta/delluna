export const name="airlines-fill";
export const id="dl_bdf08b1bb5906e2236b6";
export const url=new URL("../icons/transport/air-sea/airlines/airlines-fill.svg?v=275a367f2c5f0978e80708c125213facee6cf9311596ff3641a694ca90fb85fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
