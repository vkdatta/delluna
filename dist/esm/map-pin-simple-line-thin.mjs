export const name="map-pin-simple-line-thin";
export const id="dl_57f88d33f1384eaea671";
export const url=new URL("../icons/maps-places/locations-pins/map-pin-simple-line/map-pin-simple-line-thin.svg?v=2c9d181a5e4bd117e0b60a8063d7f944e66f3934aa60ecd0ecc356d9e3d9637e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
