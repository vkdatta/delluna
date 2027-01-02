export const name="on-hub-device-fill";
export const id="dl_dd9471cf9cb360c51f16";
export const url=new URL("../icons/mobile/connectivity/on-hub-device/on-hub-device-fill.svg?v=048a84c009084734d938305d231741575f32222d95031b305d718fb13663f4cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
