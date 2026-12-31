export const name="conveyor-belt";
export const id="dl_0b10acdca22104b00df8";
export const url=new URL("../icons/transport/traffic-roads-fuel/conveyor-belt/conveyor-belt.svg?v=56c1dc823545a64fba36658538495f0dfb141c2ab67d488e2b49cdd4e5e11d0d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
