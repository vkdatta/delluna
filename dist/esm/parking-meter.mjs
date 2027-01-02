export const name="parking-meter";
export const id="dl_92786d23200787613511";
export const url=new URL("../icons/transport/cars-road/parking_meter/parking-meter/parking-meter.svg?v=9800a4979ad6826bf75d16336ae936b385ec0adc35d9e07f54c6d6e3b7172e01",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
