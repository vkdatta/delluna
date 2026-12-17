export const name="hospital-bold";
export const id="dl_d1ba836885d741daaee0";
export const url=new URL("../icons/maps-places/buildings/hospital/hospital-bold.svg?v=c93103e4cd4a3a3c0559939d8db23b6e8d53aaa337ba1ff142cb042ee950e284",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
