export const name="car-fill";
export const id="dl_40e2854e3c0c43c08500";
export const url=new URL("../icons/transport/cars-road/car/car-fill.svg?v=ba61d87b3526dec2adee1311ebc83518a0c85893384b068d2dd7b2c51d4dc917",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
