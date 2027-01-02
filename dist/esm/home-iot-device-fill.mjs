export const name="home-iot-device-fill";
export const id="dl_cc088a54092f74473f15";
export const url=new URL("../icons/smart-home/nest-devices/home-iot-device/home-iot-device-fill.svg?v=16c6500666763cca626532bf0820b87a5e52ebeeada448e0170c9844fe3d2fbd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
