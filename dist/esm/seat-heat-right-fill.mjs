export const name="seat-heat-right-fill";
export const id="dl_dc21e8317450dea7432d";
export const url=new URL("../icons/transport/cars-road/seat-heat-right/seat-heat-right-fill.svg?v=9dd0514368398113d0d273ace8591c14ec770180772581283211a398ac4bdb81",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
