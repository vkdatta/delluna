export const name="aod-tablet";
export const id="dl_b16c2ffdda4177a584c8";
export const url=new URL("../icons/devices/tablets-wearables/aod-tablet/aod-tablet.svg?v=be51c881eca91eedd0409ba4b1fda943d3058e7882959a00d0de176498e2fd2a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
