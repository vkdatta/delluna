export const name="device-tablet-camera";
export const id="dl_57ea7fc3c99f4690a927";
export const url=new URL("../icons/devices/tablets-wearables/device-tablet-camera/device-tablet-camera.svg?v=e2bc4119c1cc3075626eecc9cf6c41ea6a50938ccc034159a9ab24c7dd4daec0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
