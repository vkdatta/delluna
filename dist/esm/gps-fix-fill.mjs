export const name="gps-fix-fill";
export const id="dl_4c9662df44394936ba88";
export const url=new URL("../icons/maps-places/locations-pins/gps-fix/gps-fix-fill.svg?v=d7a38b8ba30fa398c8efc9f6d450a74dcaf04da819c660792c199d86af435ffc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
