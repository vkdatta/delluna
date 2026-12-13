export const name="monitor-duotone";
export const id="dl_2eb3b0821df7420d89c7";
export const url=new URL("../icons/devices/computers/monitor/monitor-duotone.svg?v=93d85c4c8cc8014c2a83ff4c0ac176166c99f12b5948d22807aacfd3925c6088",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
