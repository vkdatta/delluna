export const name="car-profile-duotone";
export const id="dl_0ec642fa2256464e8e89";
export const url=new URL("../icons/transport/cars-road/car-profile/car-profile-duotone.svg?v=fdc53ac0425aebcaac0bad54768e800a605b4760213c6835836393d199a7e2a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
