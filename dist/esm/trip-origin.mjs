export const name="trip-origin";
export const id="dl_a6ea60bc18b220f2c0a4";
export const url=new URL("../icons/maps-places/locations-pins/trip-origin/trip-origin.svg?v=85e0df842ef1877e9d28409cafffc46a7e724fd7e998265bf998a548f0126d58",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
