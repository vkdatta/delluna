export const name="hotel-fill";
export const id="dl_5158f64e92f549d71eea";
export const url=new URL("../icons/leisure/travel-hospitality/hotel/hotel-fill.svg?v=cc32b1660852a69b080e49a79fa910c7a79e32d505a188ee116174793043745b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
