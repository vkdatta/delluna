export const name="villa-fill";
export const id="dl_caa7244d2ca0fd0b3aca";
export const url=new URL("../icons/maps-places/buildings/villa/villa-fill.svg?v=f96cfbefec1e30c08fe3e67e3e68b4681a59ce18d31512ef85fb90b3b452d6e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
