export const name="network-intelligence";
export const id="dl_f45ff0ccacf015b19349";
export const url=new URL("../icons/mobile/cellular-signal/network-intelligence/network-intelligence.svg?v=b1f905305f95316431cc18c842d6ade7409f3652926c0ab6431c5ec28ac20ef1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
