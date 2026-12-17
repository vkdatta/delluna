export const name="house-plug";
export const id="dl_6afc69ce5ce74f71bb2b";
export const url=new URL("../icons/maps-places/homes-houses/house-plug/house-plug.svg?v=9347a3050e9b80359576f23f78e732a98c1c385db49bda48c56ac3b0f464542c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
