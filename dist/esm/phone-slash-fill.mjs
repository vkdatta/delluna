export const name="phone-slash-fill";
export const id="dl_d02975d3b5004e7aa522";
export const url=new URL("../icons/communication/calls-contacts/phone-slash/phone-slash-fill.svg?v=f70002e4adfd43a4ebda05d9dd449c51d3797b076e75930b8b653bbf571faf08",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
