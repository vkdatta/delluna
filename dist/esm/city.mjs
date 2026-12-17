export const name="city";
export const id="dl_ad179bc8595e41cda7a9";
export const url=new URL("../icons/maps-places/buildings/city/city.svg?v=0a3b3d8b5ee663421b3797a2e67ba46c63d3a2028761d86e5ff97daf524a7209",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
