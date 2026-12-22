export const name="location_searching";
export const id="dl_f36bff16a3a87862e332";
export const url=new URL("../icons/maps-places/locations-pins/location_searching/location_searching.svg?v=5c1a7e9cae9f0f76e78eeb22fa23f2450da87b58e7c6ddc9a120a42626b165a4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
