export const name="car_fan_mid_left-fill";
export const id="dl_51a5596cf285da0ce72e";
export const url=new URL("../icons/transport/cars-road/car_fan_mid_left/car_fan_mid_left-fill.svg?v=0feb92de9f17fc2ea1658104e26b8a7f26e5da207f5f6835664bda7acadd44cb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
