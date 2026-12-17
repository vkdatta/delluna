export const name="phone-x";
export const id="dl_96e249c6044a4df2b07f";
export const url=new URL("../icons/communication/calls-contacts/phone-x/phone-x.svg?v=0a51e9a5664a9d701e878261d0f80e433cd49561a0950279c8cd8a42ac9a9e3f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
