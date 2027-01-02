export const name="minor-crash";
export const id="dl_f86ddf6aa3ce06dff6c8";
export const url=new URL("../icons/transport/traffic-roads-fuel/minor-crash/minor-crash.svg?v=c2e71412864918b9bf88b84854563a6702eaf09c160d6851bd6a5de49d774c48",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
