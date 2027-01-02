export const name="call-fill";
export const id="dl_30454a62b6e39e4d7644";
export const url=new URL("../icons/communication/calls-contacts/call/call-fill.svg?v=899820800abe87e4ba09e8d42abfe9b423a066df0af442c713979fb385145122",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
