export const name="car-battery-thin";
export const id="dl_3da5ed4471fd4c4a9c25";
export const url=new URL("../icons/transport/cars-road/car-battery/car-battery-thin.svg?v=9cbf9fb41a4f2efe7ab9cc128369a72077c14682a3a25f63d12bac3e5ec18a64",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
