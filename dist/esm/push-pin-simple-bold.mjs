export const name="push-pin-simple-bold";
export const id="dl_c68f36b34c284e4b9eb8";
export const url=new URL("../icons/maps-places/locations-pins/push-pin-simple/push-pin-simple-bold.svg?v=3ad212a8f0fc91662d211946d483cd902f8216f463ac075c99fa140f9c728005",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
