export const name="local-gas-station";
export const id="dl_16145c1ffaa7aaccf47a";
export const url=new URL("../icons/transport/traffic-roads-fuel/local-gas-station/local-gas-station.svg?v=372bd7f5bcc9daaf437c74216ff9a9e0be9ce48ac8c9bcb44ff5ca51a3965ae6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
