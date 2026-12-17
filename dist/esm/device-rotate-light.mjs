export const name="device-rotate-light";
export const id="dl_90f8583951424ad4a290";
export const url=new URL("../icons/arrows/swap-sync/device-rotate/device-rotate-light.svg?v=fe91b5fe3e5ce730a7dea9beebf279d6f1a3acd9ef5e62bce879ce5b0cc7526e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
