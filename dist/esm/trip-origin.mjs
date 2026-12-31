export const name="trip-origin";
export const id="dl_a6ea60bc18b220f2c0a4";
export const url=new URL("../icons/maps-places/locations-pins/trip-origin/trip-origin.svg?v=25e676484f279078bf8eaf8ec9d8b5564be0b064ae36f719112fa0b72fa1ffaf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
