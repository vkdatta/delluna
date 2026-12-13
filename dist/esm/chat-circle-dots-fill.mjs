export const name="chat-circle-dots-fill";
export const id="dl_fbe98c637cc448918e52";
export const url=new URL("../icons/communication/chat-messages/chat-circle-dots/chat-circle-dots-fill.svg?v=57656525f418bd300665d866ccf23ea1770aad53f154dc1dbd40074c66f97e66",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
