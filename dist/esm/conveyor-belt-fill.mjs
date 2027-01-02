export const name="conveyor-belt-fill";
export const id="dl_ad64c04d7d4786a70b6a";
export const url=new URL("../icons/transport/traffic-roads-fuel/conveyor-belt/conveyor-belt-fill.svg?v=d3351177ca119d8dc17c9b3ba4d300509c6a0e176e5d8c8438b6cadd93fe76b7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
