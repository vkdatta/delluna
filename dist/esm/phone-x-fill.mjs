export const name="phone-x-fill";
export const id="dl_d9bdfe515a184577af88";
export const url=new URL("../icons/communication/calls-contacts/phone-x/phone-x-fill.svg?v=b3e9eed2abf3ad1839aa7616d5f7d5f6d0be2da82a343f40664b43f13c538704",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
