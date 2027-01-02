export const name="pin-road-2-fill";
export const id="dl_1c1072fded6f701a3b78";
export const url=new URL("../icons/maps-places/locations-pins/pin-road-2/pin-road-2-fill.svg?v=4f295e95564432c3f2d214e09374ba2aaf7bcd4b7714534ec5ebae208cbd98c2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
