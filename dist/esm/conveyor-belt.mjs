export const name="conveyor-belt";
export const id="dl_0b10acdca22104b00df8";
export const url=new URL("../icons/transport/traffic-roads-fuel/conveyor-belt/conveyor-belt.svg?v=0a00aee7dfd4fa012b50688b63c2d18f2000103ef31f68182ae4a0d6e3a997bf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
