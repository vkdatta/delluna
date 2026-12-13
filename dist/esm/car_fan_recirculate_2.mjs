export const name="car_fan_recirculate_2";
export const id="dl_114055262edec429c002";
export const url=new URL("../icons/transport/cars-road/car_fan_recirculate_2/car_fan_recirculate_2.svg?v=71a1541ec4ee5a4c33d9e605fe2f2b963a1505f23b9b63470c945d8c376ad01f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
