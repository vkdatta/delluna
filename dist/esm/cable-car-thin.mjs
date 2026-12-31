export const name="cable-car-thin";
export const id="dl_4ea483096cc34173aa19";
export const url=new URL("../icons/transport/public-transit/cable-car/cable-car-thin.svg?v=9d768e962af50c23d9f3b8ff19373a9ebe0027bf3811887182b12fa1a1d1babe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
