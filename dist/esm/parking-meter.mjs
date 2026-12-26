export const name="parking-meter";
export const id="dl_92786d23200787613511";
export const url=new URL("../icons/transport/cars-road/parking_meter/parking-meter/parking-meter.svg?v=c9d8ae5b7326f14c2ada10dd9a25941e6bb51257e36544c6d42d349b392d362c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
