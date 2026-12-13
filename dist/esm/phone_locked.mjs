export const name="phone_locked";
export const id="dl_3270883ceb81d794b78f";
export const url=new URL("../icons/communication/calls-contacts/phone_locked/phone_locked.svg?v=b2f6441fee542f86e0de9ad9ef22cd064f2950795ce1f0870d1bb8d20675582d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
