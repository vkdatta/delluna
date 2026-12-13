export const name="hospital-fill";
export const id="dl_a62acd5d31e0445a9ca5";
export const url=new URL("../icons/maps-places/buildings/hospital/hospital-fill.svg?v=ff3f34d10349baaba1f852a2c2ddb37c22e75a041b1fbc65bb148ff914b60e43",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
