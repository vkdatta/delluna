export const name="mobile-layout-fill";
export const id="dl_ca15f6122a64334e5153";
export const url=new URL("../icons/mobile/phone/mobile-layout/mobile-layout-fill.svg?v=29a2df4588a64e7b48bc7b4e6439d153b2107585483f4feb2110d53856e812ab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
