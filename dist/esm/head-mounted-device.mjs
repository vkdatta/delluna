export const name="head-mounted-device";
export const id="dl_9a2caf612615431c3041";
export const url=new URL("../icons/devices/tablets-wearables/head-mounted-device/head-mounted-device.svg?v=d0c0f2804a96b7e47b99a3eb6b596af28a07b71ce1ab24e263cd0c2a7fb0ea84",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
