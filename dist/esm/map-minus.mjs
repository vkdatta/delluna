export const name="map-minus";
export const id="dl_8a054ee03abc4924a469";
export const url=new URL("../icons/maps-places/locations-pins/map-minus/map-minus.svg?v=339ebb0ee94cfff5099377d88f99c2509abbd10f2c7c3ab441feb6a6502da902",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
