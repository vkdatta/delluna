export const name="place-item-fill";
export const id="dl_68b36c1fbce437fbefe7";
export const url=new URL("../icons/maps-places/locations-pins/place-item/place-item-fill.svg?v=ff9a520bb04cda5f3a2f4001cbd41c021e799594648fb9935c84e022b23e678a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
