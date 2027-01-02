export const name="home-iot-device";
export const id="dl_ec9cc5c892753fea3a34";
export const url=new URL("../icons/smart-home/nest-devices/home-iot-device/home-iot-device.svg?v=736fbe72b9f81144397a5d880614adda8ab64ac40ef7a2d0f2e9460c1b3e0943",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
