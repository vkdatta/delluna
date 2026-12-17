export const name="phone-incoming-fill";
export const id="dl_d7e56956c3944a8f8ae6";
export const url=new URL("../icons/communication/calls-contacts/phone-incoming/phone-incoming-fill.svg?v=ee1863c70f83cdeb780a449f3755b3cf88ccaa4f39bd218f97a290bf9704b2cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
