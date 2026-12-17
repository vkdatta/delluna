export const name="crosshair-thin";
export const id="dl_b9dc80e090f54d478e72";
export const url=new URL("../icons/maps-places/locations-pins/crosshair/crosshair-thin.svg?v=988f63286f521ef7b6e4033fa656ce382af14074cb75842a4ae0112da35a1472",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
