export const name="finance-chip-fill";
export const id="dl_87646ed088ea0ab1c9f8";
export const url=new URL("../icons/devices/hardware-components/finance-chip/finance-chip-fill.svg?v=ac7d92ec24a12abae3d48458497534a8634f38a461198c80e09f43c80816a3bf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
