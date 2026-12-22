export const name="mark_chat_unread-fill";
export const id="dl_ed8706b549694d3c2b70";
export const url=new URL("../icons/communication/chat-messages/mark_chat_unread/mark_chat_unread-fill.svg?v=083989966b20cdd4cfd8f1882a3a09a63545f1ec48d6fe34ced8451daa23a6f9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
