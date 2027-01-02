export const name="connect-without-contact";
export const id="dl_aa5e6c9b98531c480bf9";
export const url=new URL("../icons/communication/calls-contacts/connect-without-contact/connect-without-contact.svg?v=0fcbd30b1d5151a6c54b7fda62ae0d8c4778208d08f0afb159f2791c0e7dcc80",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
