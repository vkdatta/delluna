export const name="mfg-nest-yale-lock-fill";
export const id="dl_870ea3e203968931e550";
export const url=new URL("../icons/smart-home/nest-devices/mfg-nest-yale-lock/mfg-nest-yale-lock-fill.svg?v=33e6d3904448b6c9d36ba16def689a3551b5b39deda59b9130addaa1c118a8ea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
