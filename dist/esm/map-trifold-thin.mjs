export const name="map-trifold-thin";
export const id="dl_946931f491804789875c";
export const url=new URL("../icons/maps-places/locations-pins/map-trifold/map-trifold-thin.svg?v=8b065d4661fc954fd3888860305bbf2ff9df02b706136b6db3cf2aa81378d987",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
