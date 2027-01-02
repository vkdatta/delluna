export const name="contact-phone";
export const id="dl_1d1e989056d406d38f1e";
export const url=new URL("../icons/communication/calls-contacts/contact-phone/contact-phone.svg?v=8d7f1aa3efe5e14834a320afdecb202273c613a66337776b2fa26a2a9e481400",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
