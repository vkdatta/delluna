export const name="contact_mail-fill";
export const id="dl_8472c5e9ac394aa9c513";
export const url=new URL("../icons/communication/calls-contacts/contact_mail/contact_mail-fill.svg?v=35d9c871fbb5f90908ac9a9c38392c583e946eec991e92225619721300e8b6fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
