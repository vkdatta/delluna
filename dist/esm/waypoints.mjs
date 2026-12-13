export const name="waypoints";
export const id="dl_eea846d488f3468f9765";
export const url=new URL("../icons/transport/traffic-roads-fuel/waypoints/waypoints.svg?v=41615686e61c013c6145829821f106e863762a175b1a98cac09b005489d42b11",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
