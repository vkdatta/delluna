export const name="tenancy-fill";
export const id="dl_7984f6f56e7ba5a1e304";
export const url=new URL("../icons/maps-places/buildings/tenancy/tenancy-fill.svg?v=77e884527ec591470817d1a129fd33d71a85b730019c2ad8b2e0ddba2b0412db",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
