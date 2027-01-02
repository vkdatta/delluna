export const name="mail-fill";
export const id="dl_edd96d5b9a63f7c9b370";
export const url=new URL("../icons/communication/email/mail/mail-fill.svg?v=dc2c66e0a454c18d8396cadcb14d799a1e33c2ae54d7053d38f9dfe0a04c3162",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
