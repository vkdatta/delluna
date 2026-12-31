export const name="bridge-fill";
export const id="dl_3cd9bccf651645efa548";
export const url=new URL("../icons/maps-places/buildings/bridge/bridge-fill.svg?v=54d4775abb812a65e50e0812f5f0fd9bdf7474863409798274b4013b94e0c61b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
