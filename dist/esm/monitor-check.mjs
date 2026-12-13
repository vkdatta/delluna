export const name="monitor-check";
export const id="dl_137a265fdf0947c7b059";
export const url=new URL("../icons/devices/computers/monitor-check/monitor-check.svg?v=fffdf4f7d7965f8d7a16674f87cbe9188ec8b1d0ab4eb0cfb7b26c27b72b3a3b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
