export const name="hardware-fill";
export const id="dl_2268e7877ec9d88d6367";
export const url=new URL("../icons/devices/hardware-components/hardware/hardware-fill.svg?v=2d24b318824d4d0fca980c38a8a9add1b6ae1c65a61be05a61589f7851d54e2a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
