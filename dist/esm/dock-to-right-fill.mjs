export const name="dock-to-right-fill";
export const id="dl_796be0166cba0c16327a";
export const url=new URL("../icons/devices/peripherals/dock-to-right/dock-to-right-fill.svg?v=e52cbb14b3e12f8360577651cfb2cff0f356bcdd55313d1566a37b5910e19bc7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
