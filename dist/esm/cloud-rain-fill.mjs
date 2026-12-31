export const name="cloud-rain-fill";
export const id="dl_c734f40641f24594852c";
export const url=new URL("../icons/nature/weather/cloud-rain/cloud-rain-fill.svg?v=d2f32ce7bf06a9225f5c466d1f2c683cb729526d67c8b5f4741cd270b01e8cf3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
