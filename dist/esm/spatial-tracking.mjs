export const name="spatial-tracking";
export const id="dl_cf9dbae3c5152d59dd0f";
export const url=new URL("../icons/devices/tablets-wearables/spatial-tracking/spatial-tracking.svg?v=40e247f03f14f7449fa27068067b8cd501a9e640104f13558bb957518ea72d34",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
