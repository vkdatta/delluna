export const name="contact_support-fill";
export const id="dl_e7d6bfa9c1f463629026";
export const url=new URL("../icons/communication/calls-contacts/contact_support/contact_support-fill.svg?v=d0666ed89b9577c3e3253ac284e93dacf316fe69c0f2a8b9464eff569ba05c1b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
