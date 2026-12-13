export const name="map-pin-simple-fill";
export const id="dl_5d59fc72e43e40c58f3e";
export const url=new URL("../icons/maps-places/locations-pins/map-pin-simple/map-pin-simple-fill.svg?v=0fdfe738651b25111c7b0404af0c7dfeb4f7a0e7a48d99daebfa0baf36e8deb5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
