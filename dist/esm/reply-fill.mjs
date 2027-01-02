export const name="reply-fill";
export const id="dl_3fc3939f2b231454a3de";
export const url=new URL("../icons/communication/chat-messages/reply/reply-fill.svg?v=4e27f6887d11907169f8774f3d8b95b29804b86c20462618383948537cb5a4ea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
