export const name="broadcast-bold";
export const id="dl_e5255b0970e04ed1a1a4";
export const url=new URL("../icons/mobile/connectivity/broadcast/broadcast-bold.svg?v=bebac6b8a8b3695fb0dde99b894a943bb0b6ef9b5971b6b4eb41c3d70d63b26c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
