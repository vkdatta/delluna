export const name="car-front";
export const id="dl_9d6b1e35e4d04211b868";
export const url=new URL("../icons/transport/cars-road/car-front/car-front.svg?v=bc1b42a73e27ea7adc097aa308e2dbf8d610ff58352e90e9f24563172f2f9c4e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
