export const name="map-pin-simple-area-fill";
export const id="dl_f68fa264bb794a0e9fc0";
export const url=new URL("../icons/maps-places/locations-pins/map-pin-simple-area/map-pin-simple-area-fill.svg?v=e5082493af46b5398d4cd4f415a71dac4358e479297946a0f3b0e0605a9d287c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
