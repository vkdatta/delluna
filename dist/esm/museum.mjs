export const name="museum";
export const id="dl_faf03a6288f1fd18a62d";
export const url=new URL("../icons/maps-places/buildings/museum/museum.svg?v=f86f1e1a62a2919cdf466fd13d20ed6281a1199f9a028a311373f0a582d10239",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
