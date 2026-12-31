export const name="hotel-class";
export const id="dl_e1b1e4c2a159aa21377e";
export const url=new URL("../icons/leisure/travel-hospitality/hotel-class/hotel-class.svg?v=6194ed1f111297bf29a11d3bb638a7aea38418dfa2fa21423bd10f5cc992e444",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
