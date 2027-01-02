export const name="head-mounted-device-fill";
export const id="dl_f32565fdb1f155f1f98d";
export const url=new URL("../icons/devices/tablets-wearables/head-mounted-device/head-mounted-device-fill.svg?v=9f0e2efee3d41b2ddc0fbf80e8034252e9d38b1dfd901dfd6a5f12f6c81c1816",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
