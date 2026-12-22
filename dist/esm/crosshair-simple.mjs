export const name="crosshair-simple";
export const id="dl_a0fff58075ca499b8b6f";
export const url=new URL("../icons/maps-places/locations-pins/crosshair-simple/crosshair-simple.svg?v=e5494ba1cd80d29eeb761c589cb4522a7ac23a3924d2f49c95506d13e36cfdc9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
