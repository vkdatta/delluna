export const name="mms-fill";
export const id="dl_cb9f78b8c0076bcc461f";
export const url=new URL("../icons/communication/chat-messages/mms/mms-fill.svg?v=6d7c67e9ef5014e420d6ade036b294dd20eeecae4834cc30a04ae28dd8e5760a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
