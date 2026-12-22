export const name="museum";
export const id="dl_faf03a6288f1fd18a62d";
export const url=new URL("../icons/maps-places/buildings/museum/museum.svg?v=e77530ff35a843ae508d8cd9bb58694d91d13a4a0da2c1e3fc7b333e9fdb7b22",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
