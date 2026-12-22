export const name="charging-station-thin";
export const id="dl_ac1164780cbe40d79902";
export const url=new URL("../icons/transport/traffic-roads-fuel/charging-station/charging-station-thin.svg?v=0fedaea6eb3dc6e2d3a6eb9c53e5423cb024f3782301e1742d7eaac243c62a69",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
