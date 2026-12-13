export const name="reply";
export const id="dl_6cba9f3fcb06416b95e6";
export const url=new URL("../icons/communication/chat-messages/reply/reply.svg?v=fed7cf626cc56e80b07e695a56b848845787c7955e909cd22315ed48193fe7eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
