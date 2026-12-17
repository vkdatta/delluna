export const name="watch_vibration-fill";
export const id="dl_ad39105c6edc435229a7";
export const url=new URL("../icons/devices/tablets-wearables/watch_vibration/watch_vibration-fill.svg?v=0c96a8d5a1d38788caa39df965f7cf6c1454d5765152c3e9b4ac6c4338c2da83",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
