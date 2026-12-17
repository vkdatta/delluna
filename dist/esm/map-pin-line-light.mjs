export const name="map-pin-line-light";
export const id="dl_f85e78dccfa649af8ea4";
export const url=new URL("../icons/maps-places/locations-pins/map-pin-line/map-pin-line-light.svg?v=54809d554f448130f0d9bd3343b79c38aae9641e40043f9b9144b5aa6c501b8a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
