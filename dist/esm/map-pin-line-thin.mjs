export const name="map-pin-line-thin";
export const id="dl_e25644c25cd94b74ad4c";
export const url=new URL("../icons/maps-places/locations-pins/map-pin-line/map-pin-line-thin.svg?v=c8ccd6aaac29de74633596908ff40f52da8d00a3179b130825cdf56fe71651f1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
