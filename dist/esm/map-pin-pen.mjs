export const name="map-pin-pen";
export const id="dl_cb2009bccf784cb6bb66";
export const url=new URL("../icons/maps-places/locations-pins/map-pin-pen/map-pin-pen.svg?v=87851d7fe43f15d708976c0396c4c01f4800227baec06023eca4195574f3916a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
