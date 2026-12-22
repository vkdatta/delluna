export const name="spatial-tracking";
export const id="dl_cf9dbae3c5152d59dd0f";
export const url=new URL("../icons/devices/tablets-wearables/spatial-tracking/spatial-tracking.svg?v=21f2ef6e9dcc7d1ecb3359feae765a126bdadd09a439abf80b29b0592d6f7d1a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
