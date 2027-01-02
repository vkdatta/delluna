export const name="hardware";
export const id="dl_c6e908d82277e7b5844e";
export const url=new URL("../icons/devices/hardware-components/hardware/hardware.svg?v=2ba8dcddaaec2fa532641f0b89b8953872dd50ff51f9e199a20b39bdea523996",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
