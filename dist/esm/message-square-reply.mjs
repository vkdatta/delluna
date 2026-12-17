export const name="message-square-reply";
export const id="dl_60c744a24be54f73a220";
export const url=new URL("../icons/communication/chat-messages/message-square-reply/message-square-reply.svg?v=2530f053a1c281a6fd67e26ef4d470e56ace59ea07c2bc3949c1f3ab463f77c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
