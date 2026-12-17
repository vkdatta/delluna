export const name="map-pin-simple-light";
export const id="dl_ce35cd7770dd4f90ab87";
export const url=new URL("../icons/maps-places/locations-pins/map-pin-simple/map-pin-simple-light.svg?v=e054089f6044f49510dd72a02ab1c984162919e77fd564dc64fabf7c20d08217",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
