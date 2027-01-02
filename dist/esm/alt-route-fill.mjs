export const name="alt-route-fill";
export const id="dl_1682ececc721f933c81e";
export const url=new URL("../icons/maps-places/navigation-compass/alt-route/alt-route-fill.svg?v=3146c365611e9c31158208f98adbeaf22237ec5927fa1af07f52c00e0654d37d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
