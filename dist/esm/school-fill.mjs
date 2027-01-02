export const name="school-fill";
export const id="dl_dbf21aa55f3c1aa12c6e";
export const url=new URL("../icons/maps-places/buildings/school/school-fill.svg?v=69c77752a0b5e7b5ee5940124d6c03ba8230941744a291d508a63a9679d19704",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
