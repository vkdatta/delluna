export const name="device-tablet-camera-duotone";
export const id="dl_6158793358b14038a701";
export const url=new URL("../icons/devices/tablets-wearables/device-tablet-camera/device-tablet-camera-duotone.svg?v=af99f2184e0033645acd1cc6a92f7ac31b54ca7346f33b83f954f6e1f7751d8c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
