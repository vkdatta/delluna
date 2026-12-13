export const name="chat-circle-dots-duotone";
export const id="dl_34feae68c3c3446d9498";
export const url=new URL("../icons/communication/chat-messages/chat-circle-dots/chat-circle-dots-duotone.svg?v=361680d35411ce4611191eb4a24a1b7d309deee350a4faea1808bdcde5700045",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
