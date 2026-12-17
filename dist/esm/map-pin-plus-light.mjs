export const name="map-pin-plus-light";
export const id="dl_317f48d3d15149a5b970";
export const url=new URL("../icons/maps-places/locations-pins/map-pin-plus/map-pin-plus-light.svg?v=3ea6ab4a166ef441e89d614ccb35553e8830d1aaa31cb84a46f35ceb73198268",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
