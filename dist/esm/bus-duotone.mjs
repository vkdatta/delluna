export const name="bus-duotone";
export const id="dl_7325b5fd37c54bd7ac89";
export const url=new URL("../icons/transport/cars-road/bus/bus-duotone.svg?v=f7ee5d9f259fcd118d183329b4df9a2c64bf261b7b4b6399cb9d4f4fa6384ffb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
