export const name="chat-circle-duotone";
export const id="dl_3a646999ae6b46e4ab6c";
export const url=new URL("../icons/communication/chat-messages/chat-circle/chat-circle-duotone.svg?v=cee51ebf9726123b5fcb4139300dcf7f1bc5cb50373db7cb6f5e45a64a87fe3c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
