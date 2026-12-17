export const name="route-off";
export const id="dl_fb292dc77a894ba68158";
export const url=new URL("../icons/maps-places/navigation-compass/route-off/route-off.svg?v=60a126190e2731ccccc38bfeb79820013387074fec86fd3e25b6ef128d3b01bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
