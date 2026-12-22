export const name="outgoing_mail";
export const id="dl_44f1915d98070d26ddd1";
export const url=new URL("../icons/communication/email/outgoing_mail/outgoing_mail.svg?v=982d1bb12cba2bb768b947389c86fdcf827cc527ebb73084948619ede6e9a1c0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
