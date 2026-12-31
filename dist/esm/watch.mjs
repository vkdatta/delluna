export const name="watch";
export const id="dl_0c6e4d29e2e7438d96fc";
export const url=new URL("../icons/devices/tablets-wearables/watch/watch.svg?v=323b28fb7d19120f92b3f5abf0ea7f54660bb9e8e5a8202ca18c70b525046388",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
