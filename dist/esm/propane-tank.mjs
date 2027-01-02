export const name="propane-tank";
export const id="dl_fdcfce400dc2bb2fa538";
export const url=new URL("../icons/smart-home/climate-hvac/propane-tank/propane-tank.svg?v=3fd3c2bcfcdbbf5a6d62587a9a1341151452806afe9dc964045da65f53550cf5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
