export const name="nest_cam_floodlight";
export const id="dl_93af131046082ec76bb4";
export const url=new URL("../icons/smart-home/nest-devices/nest_cam_floodlight/nest_cam_floodlight.svg?v=75668f4b9031c28ff640da4477ecefbab09d01ca77f9e94c15769f0be78f0ff5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
