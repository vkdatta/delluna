export const name="message-circle-reply";
export const id="dl_b9e28f1e3eea4da3a244";
export const url=new URL("../icons/communication/chat-messages/message-circle-reply/message-circle-reply.svg?v=0ab0349c3fe4f2cd80073c664887e95b5f8ec1b983c9d753cd8b19f23767b619",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
