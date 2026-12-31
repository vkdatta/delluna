export const name="map-trifold-bold";
export const id="dl_a1ea68bc309e4f5e8b53";
export const url=new URL("../icons/maps-places/locations-pins/map-trifold/map-trifold-bold.svg?v=ffe4ca4171e9a63dbafc8ae5a3c1028b9b7a8a1882551af378f67135c7305d4b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
