export const name="aod-watch";
export const id="dl_803fc850c7a6f353f675";
export const url=new URL("../icons/devices/tablets-wearables/aod-watch/aod-watch.svg?v=03343dd3ba85137f67d49ad82d3fcf010e2993365f08e5b6ac493e699c8cf458",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
