export const name="mail";
export const id="dl_4c21df6293a441d2bdae";
export const url=new URL("../icons/communication/email/mail/mail.svg?v=6ce3fb5822a19fea66a3706c86a69e3954bee5bee54cfc4f26a4d8cdc66e028b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
