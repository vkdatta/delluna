export const name="charging-station-light";
export const id="dl_e4730cb1f57747a9a668";
export const url=new URL("../icons/transport/traffic-roads-fuel/charging-station/charging-station-light.svg?v=d7a74cb5aee6c601260f37667513d82fe0c67bab4a93fdd228c22eee31b9e9eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
