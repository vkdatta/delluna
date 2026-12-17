export const name="church-duotone";
export const id="dl_16cf9de31fbc486c8d28";
export const url=new URL("../icons/maps-places/buildings/church/church-duotone.svg?v=8c55a5526190b46b88ecf2debadbbaf5814f7be2088df5d54632b5ff596fee62",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
