export const name="push-pin-simple-slash";
export const id="dl_041b195441c84852a6bb";
export const url=new URL("../icons/maps-places/locations-pins/push-pin-simple-slash/push-pin-simple-slash.svg?v=9b03847e7dd66b903e2d72b6ad2833603601933a4d1a46bc98a8df0e2bdc263c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
