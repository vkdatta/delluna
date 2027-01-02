export const name="contacts";
export const id="dl_1168cb13c32be3f4ce51";
export const url=new URL("../icons/communication/calls-contacts/contacts/contacts.svg?v=6358fb9bc1d904cb47e74803348cf9512cd13a0c8077885a9038c67a3aa07e25",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
