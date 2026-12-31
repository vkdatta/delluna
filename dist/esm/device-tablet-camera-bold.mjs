export const name="device-tablet-camera-bold";
export const id="dl_172386062a8a4398b2b6";
export const url=new URL("../icons/devices/tablets-wearables/device-tablet-camera/device-tablet-camera-bold.svg?v=ddecc90f88501067078e005d6d82f1f6e57b793f0b62fcd23081f17c45eff0ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
