export const name="seat-vent-left-fill";
export const id="dl_1e9e1cbfce6e534ee077";
export const url=new URL("../icons/transport/cars-road/seat-vent-left/seat-vent-left-fill.svg?v=0913da19d3122252b463619df59468cbecfdb7ad4b7a216a76566349ce16d29f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
