export const name="propane-fill";
export const id="dl_dd9255b0cdbd632cb4c3";
export const url=new URL("../icons/smart-home/climate-hvac/propane/propane-fill.svg?v=3e3f39767f6da1b09b6eb13b3599e1edd26c5fa4a621f10acdc10706bfb79328",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
