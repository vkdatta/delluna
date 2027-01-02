export const name="foundation";
export const id="dl_3174228aa93b1350f6c4";
export const url=new URL("../icons/maps-places/buildings/foundation/foundation.svg?v=2bdcfb573041df9ec5f686aa09b3a59d16b4650b85f5a22a0f258677e44664b2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
