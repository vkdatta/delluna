export const name="car-thin";
export const id="dl_cfe9ad8181294ad8bb3f";
export const url=new URL("../icons/transport/cars-road/car/car-thin.svg?v=e825cc9756aa985ff6d089efdf13d93952d0325aae51371f3d2b8ba5d96bb476",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
