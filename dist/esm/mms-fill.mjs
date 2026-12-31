export const name="mms-fill";
export const id="dl_cb9f78b8c0076bcc461f";
export const url=new URL("../icons/communication/chat-messages/mms/mms-fill.svg?v=6511850901afcc9aa9cd9547103817a53a7238a0589facd7d250240d62e22ef8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
