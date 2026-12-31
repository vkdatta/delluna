export const name="nest-remote-comfort-sensor";
export const id="dl_5acd813a00d6a444099f";
export const url=new URL("../icons/smart-home/nest-devices/nest-remote-comfort-sensor/nest-remote-comfort-sensor.svg?v=88b9dcaeea3e7533811c74280e3a6f75ca4db46e3ca7eec3cc137f527c7f813d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
