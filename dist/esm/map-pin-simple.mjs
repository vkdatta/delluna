export const name="map-pin-simple";
export const id="dl_76c382afe89e496fb580";
export const url=new URL("../icons/maps-places/locations-pins/map-pin-simple/map-pin-simple.svg?v=6537a634d2b02514d1fdf43c757a16bb943cc283a4a8eef4307e73aef0754cb0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
