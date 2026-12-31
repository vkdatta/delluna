export const name="map-pin-duotone";
export const id="dl_0bc5ac29f9ec439b8539";
export const url=new URL("../icons/maps-places/locations-pins/map-pin/map-pin-duotone.svg?v=c21ced095b724128b17c25ce60f40e32d98d14339038d818cf79140dc1e04349",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
