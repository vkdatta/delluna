export const name="chat-dots-light";
export const id="dl_940f68abdeac4aaabc39";
export const url=new URL("../icons/communication/chat-messages/chat-dots/chat-dots-light.svg?v=8641d871899b09f087407b8d4fa2e5717d9993f83357e6e1da834941117cfe81",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
