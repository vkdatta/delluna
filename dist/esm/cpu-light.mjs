export const name="cpu-light";
export const id="dl_f27460f6a5124c8bb221";
export const url=new URL("../icons/devices/hardware-components/cpu/cpu-light.svg?v=8d507aee2b3043043a1804dfb91cb4bb83c38c5172f6d37709c9dccf5992f68e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
