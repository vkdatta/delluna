export const name="pin-end-fill";
export const id="dl_7bd9518674e5e443ebb5";
export const url=new URL("../icons/maps-places/locations-pins/pin-end/pin-end-fill.svg?v=cef4b7d58206532225302a8031cbc5cff1a81c1f8e3cfe01b113febe0b4f0f4c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
