export const name="gps-slash-duotone";
export const id="dl_7203958c9a534f3a8e85";
export const url=new URL("../icons/maps-places/locations-pins/gps-slash/gps-slash-duotone.svg?v=52d6e8ef76e6b48f2cf1e42c6327ea9f0bce02f43b96dbdfc3b746379aaf19e6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
