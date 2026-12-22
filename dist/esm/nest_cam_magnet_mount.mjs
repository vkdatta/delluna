export const name="nest_cam_magnet_mount";
export const id="dl_6afcd122ef10339830ba";
export const url=new URL("../icons/smart-home/nest-devices/nest_cam_magnet_mount/nest_cam_magnet_mount.svg?v=24c8b0f4539cc311cd388f3ffb21b01003e8539f0931f3d0a2f7150b21b4575d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
