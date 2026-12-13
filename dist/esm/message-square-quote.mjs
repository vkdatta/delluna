export const name="message-square-quote";
export const id="dl_8a5eda9b0ccf45feb4db";
export const url=new URL("../icons/communication/chat-messages/message-square-quote/message-square-quote.svg?v=33f26a78918669ff1b0a816de934b5506debff3c4256d695c83e52e261c7f791",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
