export const name="chats-circle-thin";
export const id="dl_18db3886df414d23ab79";
export const url=new URL("../icons/communication/chat-messages/chats-circle/chats-circle-thin.svg?v=a82587b3b006d443ed63d8001c93a5587d4ed02fa4ad6baa8859a54e73e5b9ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
