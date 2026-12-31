export const name="seat-vent-right-fill";
export const id="dl_e9dfbc811db732d8ff42";
export const url=new URL("../icons/transport/cars-road/seat-vent-right/seat-vent-right-fill.svg?v=3768ccc241048747351aa3263413597226b223a927539e0a5dcbaaff7caa5d89",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
