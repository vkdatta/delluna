export const name="pinch-fill";
export const id="dl_fb4e00227d201de311bc";
export const url=new URL("../icons/mobile/gestures-sensors/pinch/pinch-fill.svg?v=583b62db3cd817ee418432a5289679c63c11f30c70d8b81cf279b87f5b7bef3d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
