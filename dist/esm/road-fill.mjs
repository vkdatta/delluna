export const name="road-fill";
export const id="dl_75b008c90946b32936a3";
export const url=new URL("../icons/transport/traffic-roads-fuel/road/road-fill.svg?v=9b3e134a07752764b7b354c43772328b7ce82526862c62adb0f7fc25f053c2b8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
