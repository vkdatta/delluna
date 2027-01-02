export const name="local-gas-station";
export const id="dl_16145c1ffaa7aaccf47a";
export const url=new URL("../icons/transport/traffic-roads-fuel/local-gas-station/local-gas-station.svg?v=dba6f91e59c3502b651174beb421567fa76223fe0109a6229e447927259fa43b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
