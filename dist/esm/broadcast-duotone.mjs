export const name="broadcast-duotone";
export const id="dl_29abcb573c20480e8f01";
export const url=new URL("../icons/mobile/connectivity/broadcast/broadcast-duotone.svg?v=d11faf62485744d441a5edb183b14ba6cdfb513f2cda3b1bf8b8bfbe58e44989",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
