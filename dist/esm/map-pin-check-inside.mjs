export const name="map-pin-check-inside";
export const id="dl_c3bf1a6f3f4643bda626";
export const url=new URL("../icons/maps-places/locations-pins/map-pin-check-inside/map-pin-check-inside.svg?v=00e7c5f77a1d4cc1a85420dc3b10c14b7f5dc1b770451548de5d40c202b6f87a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
