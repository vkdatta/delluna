export const name="axis-3d";
export const id="dl_f0caa143472a4e949420";
export const url=new URL("../icons/shapes/geometry-vector/axis-3d/axis-3d.svg?v=d1b3b44aebf82b9e17e61b2dc852347c9bb9d7d83590b5b9641dc8852b5c30bf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
