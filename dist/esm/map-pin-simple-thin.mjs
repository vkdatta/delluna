export const name="map-pin-simple-thin";
export const id="dl_a689e18e41ed42aa9bae";
export const url=new URL("../icons/maps-places/locations-pins/map-pin-simple/map-pin-simple-thin.svg?v=abc942a4771682034c5c8032dd59d78820e8535f5a352972499f1063b50be2a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
