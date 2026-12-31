export const name="building-apartment-light";
export const id="dl_312908bf01e749fb8138";
export const url=new URL("../icons/maps-places/buildings/building-apartment/building-apartment-light.svg?v=56b8e07dd461c058ca8eb787eda22600c4cab0631ad1ec4c8f13f73cdba9f6c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
