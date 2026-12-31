export const name="scooter-duotone";
export const id="dl_e95e171a6a7776ffd1bd";
export const url=new URL("../icons/transport/cars-road/scooter/scooter-duotone.svg?v=e6d8e4093b4be91adb962931ec19cf47ef910ed3d15e3e207409c9cd13686a50",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
