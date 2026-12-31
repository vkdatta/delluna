export const name="conveyor-belt-fill";
export const id="dl_ad64c04d7d4786a70b6a";
export const url=new URL("../icons/transport/traffic-roads-fuel/conveyor-belt/conveyor-belt-fill.svg?v=15a185e3f4cc88ebc46d8b74a7eb051fed0d631d3a6815a3331e14da03c62798",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
