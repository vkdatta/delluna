export const name="house-siding-fill";
export const id="dl_90a8e3a691ef280fa416";
export const url=new URL("../icons/maps-places/homes-houses/house-siding/house-siding-fill.svg?v=63bc3638777bce389698a1218c6a216a1f8094d370d4a0a4a1c6ba1eb6b679d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
