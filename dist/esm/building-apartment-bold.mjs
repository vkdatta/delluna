export const name="building-apartment-bold";
export const id="dl_128584040c2140c49013";
export const url=new URL("../icons/maps-places/buildings/building-apartment/building-apartment-bold.svg?v=f9a7cc9a6c0e3680ebde86d37a9e250ba21a9613caf889e97cb0b3dc91620b82",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
