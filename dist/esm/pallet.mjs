export const name="pallet";
export const id="dl_65f05465a483eb393c21";
export const url=new URL("../icons/transport/traffic-roads-fuel/pallet/pallet.svg?v=5c1ef8eaefe8698c6459b14a2e0cf5203db7cda971b4aa819d597266af9a7df9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
