export const name="seat-vent-right-fill";
export const id="dl_e9dfbc811db732d8ff42";
export const url=new URL("../icons/transport/cars-road/seat-vent-right/seat-vent-right-fill.svg?v=fb28cdf75da8a2169ee453f988605e7f8c5dd40a7653f00df2e2cabdc1abcfae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
