export const name="city-bold";
export const id="dl_5718424261c64bc4b1c4";
export const url=new URL("../icons/maps-places/buildings/city/city-bold.svg?v=0a4706e71d38f1ccee29661ef32b3f63121fa147d075a01c96b9e1dafefbb40b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
