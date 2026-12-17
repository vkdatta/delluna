export const name="fire-extinguisher";
export const id="dl_c95e9a284731469a8870";
export const url=new URL("../icons/nature/space-landscape-fire/fire-extinguisher/fire-extinguisher.svg?v=08c96117256d45934099176ce51ecfc9dd38e7e30e005b1d56ddd2087c5f139c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
