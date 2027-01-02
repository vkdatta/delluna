export const name="conversation";
export const id="dl_40a69840d348eacf6625";
export const url=new URL("../icons/communication/chat-messages/conversation/conversation.svg?v=1686b89451080a86bd40a75926ed86eb22533fa7161fa140a9cc1ecfe8625cda",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
