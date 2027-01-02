export const name="print";
export const id="dl_e08826d44f5a549ae0d6";
export const url=new URL("../icons/devices/peripherals/print/print.svg?v=e38622b64faee1a956c8814f3b662d4c1f15329031fc38d8ed3a62bee91bd2a1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
