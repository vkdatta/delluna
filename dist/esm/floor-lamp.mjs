export const name="floor-lamp";
export const id="dl_7302a541151791ba7cd6";
export const url=new URL("../icons/maps-places/buildings/floor-lamp/floor-lamp.svg?v=4719e752709940b837a192d500a4de065462c1d6e17ecff99ac438e37dd3b299",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
