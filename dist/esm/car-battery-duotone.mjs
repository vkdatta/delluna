export const name="car-battery-duotone";
export const id="dl_23aeb68bf01849f2acd4";
export const url=new URL("../icons/transport/cars-road/car-battery/car-battery-duotone.svg?v=5e97b4d35f76ac3c4bb5c67c0cb11d859e9820475f4ba7e4f8cc1f825fdcae0d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
