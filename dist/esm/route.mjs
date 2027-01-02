export const name="route";
export const id="dl_9eb7867d6accc80c5e45";
export const url=new URL("../icons/maps-places/navigation-compass/route/route.svg?v=5a96f0452f0bd6ac6cdf382407f621b7a61b09baec6c8106d9e8e9a2ecfb0e7e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
