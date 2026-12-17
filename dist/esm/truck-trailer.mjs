export const name="truck-trailer";
export const id="dl_cf6d0298c8c0f28003d9";
export const url=new URL("../icons/transport/cars-road/truck-trailer/truck-trailer.svg?v=3c7789c3a05796a57d251df0528cf6a7081b5eaebe1c2cc39d69b76d944409e9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
