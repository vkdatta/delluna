export const name="map-pin-simple-area-light";
export const id="dl_aae78cc342e748359170";
export const url=new URL("../icons/maps-places/locations-pins/map-pin-simple-area/map-pin-simple-area-light.svg?v=befb42689d0b26f2f3003f20dbe0e2856f33074ee86ac75a2d2f2c2f660404d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
