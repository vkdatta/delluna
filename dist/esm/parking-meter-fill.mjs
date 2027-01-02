export const name="parking-meter-fill";
export const id="dl_fb8fb8a3b4df660cdbff";
export const url=new URL("../icons/transport/cars-road/parking_meter/parking-meter/parking-meter-fill.svg?v=b2c40e4a71888203f6f20959479716cb33eca7faaf2ef74ba118234ddf22a7bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
