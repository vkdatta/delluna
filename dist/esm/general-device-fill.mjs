export const name="general-device-fill";
export const id="dl_bd8a7ec0684552926e5a";
export const url=new URL("../icons/devices/computers/general-device/general-device-fill.svg?v=3e8195a049e2e775cb5cb8441af3b75ea9334961cd9f770b6656617ed499b3f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
