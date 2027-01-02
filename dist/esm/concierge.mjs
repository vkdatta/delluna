export const name="concierge";
export const id="dl_731ae8ed688126ad6b31";
export const url=new URL("../icons/leisure/travel-hospitality/concierge/concierge.svg?v=17baff08db63cb944157df85424a5d39c3cf815f9c24a0484895edd8ac7f5d1d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
