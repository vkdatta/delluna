export const name="dual-screen-fill";
export const id="dl_710ccba79a3ca04b6202";
export const url=new URL("../icons/mobile/screen-display/dual-screen/dual-screen-fill.svg?v=d6dc9e7f66c78c505286f8754b6ed213541c31e8b0bc8b242b114321e98f56c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
