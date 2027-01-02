export const name="watch-vibration-fill";
export const id="dl_ad39105c6edc435229a7";
export const url=new URL("../icons/devices/tablets-wearables/watch-vibration/watch-vibration-fill.svg?v=606bd52da4a24ec23936758f517f46e35b39655a2373441d001ddf4b24cfb61f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
