export const name="map-trifold-duotone";
export const id="dl_1c79f290001544d2ba5a";
export const url=new URL("../icons/maps-places/locations-pins/map-trifold/map-trifold-duotone.svg?v=51fc6df1cb4a67fcf8ec828735f3d2eb163c14d998b2bd34b1507782bf40bb5c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
