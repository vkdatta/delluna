export const name="trip-fill";
export const id="dl_2f94f31327a71f129c3c";
export const url=new URL("../icons/maps-places/locations-pins/trip/trip-fill.svg?v=0580921d9b0d4096a0f319394ad5cca1a7cf66950cb0c5512de42617507a6e1c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
