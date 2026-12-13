export const name="car-battery";
export const id="dl_d81d6c5012cc462a9ada";
export const url=new URL("../icons/transport/cars-road/car-battery/car-battery.svg?v=7fb63d1737402d3a567b469c2970ec72135809e088108e4b1dc9793649e5a992",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
