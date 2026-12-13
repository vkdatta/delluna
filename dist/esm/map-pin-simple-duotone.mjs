export const name="map-pin-simple-duotone";
export const id="dl_d4f344e2718c439da080";
export const url=new URL("../icons/maps-places/locations-pins/map-pin-simple/map-pin-simple-duotone.svg?v=df0baa8278fb1ec035bfdb53bba2379a0864d1b0b24a71623ab5079f4e20d40f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
