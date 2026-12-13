export const name="chat_paste_go-fill";
export const id="dl_f09bb052cf84b2d62988";
export const url=new URL("../icons/communication/chat-messages/chat_paste_go/chat_paste_go-fill.svg?v=b746639c3ac3ecf78f472584ccabc431bbe034aed45ddd85cc064f8ca3b3b018",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
