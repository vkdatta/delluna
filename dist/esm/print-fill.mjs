export const name="print-fill";
export const id="dl_9ff6871e61b2d638eefa";
export const url=new URL("../icons/devices/peripherals/print/print-fill.svg?v=d766cfb09c68d0efb9c6a973014dafda66a4cda76ba1be9770895d580f6ccee4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
