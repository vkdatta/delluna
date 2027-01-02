export const name="traffic";
export const id="dl_bc7f9bc7ffa46999fc55";
export const url=new URL("../icons/transport/traffic-roads-fuel/traffic/traffic.svg?v=a07bfd9c310d12f653fc931aa153c6ea1941dcaca9f534b615cb2bf0f0f834c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
