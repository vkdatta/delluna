export const name="map-pin-simple-area-bold";
export const id="dl_5eab8dceda234122967d";
export const url=new URL("../icons/maps-places/locations-pins/map-pin-simple-area/map-pin-simple-area-bold.svg?v=e405b0e11781104446d1c9430a61782c5550043e057b7d3ff3eeb553f2a61b52",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
