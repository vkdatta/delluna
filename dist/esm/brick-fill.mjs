export const name="brick-fill";
export const id="dl_a376ed63536dbfb24b48";
export const url=new URL("../icons/maps-places/buildings/brick/brick-fill.svg?v=dabc097146f9d91c5f7678e21e9eb77b5648beaaf5e5c8399bbcc25f2367f7f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
