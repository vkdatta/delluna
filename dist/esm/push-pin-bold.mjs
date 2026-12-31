export const name="push-pin-bold";
export const id="dl_9b17b604f7554c70b7c8";
export const url=new URL("../icons/maps-places/locations-pins/push-pin/push-pin-bold.svg?v=47cf424c346b4cf5b581f037499d519796735f4c1b31a0ec44b945d43779aa4b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
