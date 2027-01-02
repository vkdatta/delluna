export const name="map-pin-fill";
export const id="dl_db541a1a16a749d0bfab";
export const url=new URL("../icons/maps-places/locations-pins/map-pin/map-pin-fill.svg?v=0480a057e6ae95fc2176e33564b1ea6d6b6e31e2398bd9e789f7097baf3315df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
