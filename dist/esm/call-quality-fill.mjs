export const name="call-quality-fill";
export const id="dl_f4a000cebb4c3cfc20d6";
export const url=new URL("../icons/communication/calls-contacts/call-quality/call-quality-fill.svg?v=6709491d3186e9ac2fca4bc2004b91fb6ae1cf03933e88396e04514bc7640402",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
