export const name="marker-circle-fill";
export const id="dl_2585452e5f3f4532bb38";
export const url=new URL("../icons/maps-places/locations-pins/marker-circle/marker-circle-fill.svg?v=e0523df5662f6fec5055c1ba2a2f946fbb8b7eeef544a9e1a170ae952ae2ab84",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
