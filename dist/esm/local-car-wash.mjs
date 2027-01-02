export const name="local-car-wash";
export const id="dl_7314762d9e3608f512df";
export const url=new URL("../icons/transport/cars-road/local-car-wash/local-car-wash.svg?v=739b6b2ddc47380e383d05b2b23e261a58a1d3252d8b2dc36a4176f98841e01d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
