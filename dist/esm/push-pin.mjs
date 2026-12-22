export const name="push-pin";
export const id="dl_b16888fc9b18403584d7";
export const url=new URL("../icons/maps-places/locations-pins/push-pin/push-pin.svg?v=64c2dc8e17ac0dc1107990c1843654804f7960c35c49acdb5df5c45286910de1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
