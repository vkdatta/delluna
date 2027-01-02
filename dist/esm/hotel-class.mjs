export const name="hotel-class";
export const id="dl_e1b1e4c2a159aa21377e";
export const url=new URL("../icons/leisure/travel-hospitality/hotel-class/hotel-class.svg?v=47ad306cc08f3d7ff2cdf0205ac3f3d7a368f82a38b90e45835b00bf22ee93c0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
