export const name="map-trifold-fill";
export const id="dl_65884bab01fa431ab371";
export const url=new URL("../icons/maps-places/locations-pins/map-trifold/map-trifold-fill.svg?v=09ce0b41cc6bae13a9e89b78e9c7c4c64053d3e62d4f94b47ee62224387f0400",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
