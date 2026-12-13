export const name="map-pin-bold";
export const id="dl_079014f24c9f4a77924b";
export const url=new URL("../icons/maps-places/locations-pins/map-pin/map-pin-bold.svg?v=07bb9883e9e324d0043309d8f7e41a1b2a8db80acb8371be8294edd9135f3b69",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
