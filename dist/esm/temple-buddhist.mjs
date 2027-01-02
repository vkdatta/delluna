export const name="temple-buddhist";
export const id="dl_8dd090d07d29b3fca6e0";
export const url=new URL("../icons/maps-places/buildings/temple-buddhist/temple-buddhist.svg?v=2f2bdd7384dcde0649bb291d162f868721826bd7dedb1f7d3071205fb8c790bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
