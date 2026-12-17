export const name="map-pin-simple-area";
export const id="dl_fb22d637114c4eb89a54";
export const url=new URL("../icons/maps-places/locations-pins/map-pin-simple-area/map-pin-simple-area.svg?v=2162481885d0ea813bb71ac1ad66f2e9049b1800b3ce1ef40fb2e56131024679",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
