export const name="personal-places-fill";
export const id="dl_d272c47095814ec069ab";
export const url=new URL("../icons/maps-places/locations-pins/personal-places/personal-places-fill.svg?v=b1da976be8ec34e00d8a56ce3853be8915ec1e98841484105250168cdeca867d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
