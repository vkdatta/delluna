export const name="hvac";
export const id="dl_5d96865073d64928618b";
export const url=new URL("../icons/smart-home/climate-hvac/hvac/hvac.svg?v=877786a414b27b7a444ed0275600aded772e5c37de357c11eac7b54906dfb2cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
