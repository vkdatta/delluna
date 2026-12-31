export const name="finance-chip-fill";
export const id="dl_87646ed088ea0ab1c9f8";
export const url=new URL("../icons/devices/hardware-components/finance-chip/finance-chip-fill.svg?v=49d823f7293d790bd7bb94e67fe932af1dd2b0afd832d4a5369c88ca3be4a875",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
