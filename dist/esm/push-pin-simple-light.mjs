export const name="push-pin-simple-light";
export const id="dl_d60a2779f0144b6791f3";
export const url=new URL("../icons/maps-places/locations-pins/push-pin-simple/push-pin-simple-light.svg?v=552814afeb546baf6c0c69f1675c05323e452d6028691bda979c5d224fa8d6ff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
