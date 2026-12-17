export const name="map-pin-search";
export const id="dl_cbc6f09436e54304acad";
export const url=new URL("../icons/maps-places/locations-pins/map-pin-search/map-pin-search.svg?v=032d11c1627d8837afacdb3ed0f7b3b94c8b065b89adfd19387cf2da7cd1eeb0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
