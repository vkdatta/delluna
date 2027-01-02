export const name="tatami-seat";
export const id="dl_e23a785e6a41ef3f85ae";
export const url=new URL("../icons/transport/cars-road/tatami-seat/tatami-seat.svg?v=a1b3fbc8ac9f303415a0f0b7b2d4948c8a301d90a764ec732082c45657054a78",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
