export const name="wifi-secure-bold";
export const id="dl_6cf9a892ca3c4c6fb0f0";
export const url=new URL("../icons/wifi-icons/wifi-secure/wifi-secure-bold.svg?v=8bf98d6a824d12d031a82529d4874431459f3642f3b4b168d83976cb615ed313",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
