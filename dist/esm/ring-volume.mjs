export const name="ring-volume";
export const id="dl_d608c6bc275ad5e3a4d9";
export const url=new URL("../icons/communication/calls-contacts/ring-volume/ring-volume.svg?v=44fb8c8b4fddfee3745966085e69158f8e08dfa6bda0e5238411374dc9c09f0d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
