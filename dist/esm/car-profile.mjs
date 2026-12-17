export const name="car-profile";
export const id="dl_6eedd93b29dc48c2918e";
export const url=new URL("../icons/transport/cars-road/car-profile/car-profile.svg?v=be8757b255ba0294ae73f6b79d0ab823efb3589be7333c83d525b677b01b47af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
