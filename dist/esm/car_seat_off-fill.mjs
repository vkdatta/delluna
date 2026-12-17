export const name="car_seat_off-fill";
export const id="dl_185c4633e6a02ffc8125";
export const url=new URL("../icons/transport/cars-road/car_seat_off/car_seat_off-fill.svg?v=7f6fa724d13da9a056c64f26379fa02f475da0e29e5f4fd8a7fc1ef35eebb78b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
