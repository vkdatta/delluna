export const name="your-trips";
export const id="dl_d2bca2f7f8d6399a043a";
export const url=new URL("../icons/leisure/travel-hospitality/your-trips/your-trips.svg?v=f5a205d4119d9f0bafae756a883259680741129c59aa27341adf506fc008c49d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
