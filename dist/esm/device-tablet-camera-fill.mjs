export const name="device-tablet-camera-fill";
export const id="dl_ef293cdac00b4e6eaf37";
export const url=new URL("../icons/devices/tablets-wearables/device-tablet-camera/device-tablet-camera-fill.svg?v=1b6298a9b9ef37d3a8d0d9e5fd73aa249fa254658a4158af8c5c4b2ace20f87b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
