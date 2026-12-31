export const name="family-home-fill";
export const id="dl_0601c0ab90477aa0bd6f";
export const url=new URL("../icons/people/groups-community/family-home/family-home-fill.svg?v=af6eb72739ec16294f6f96364caa88e4d330fe7204f544e0637a3ecfb38522a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
