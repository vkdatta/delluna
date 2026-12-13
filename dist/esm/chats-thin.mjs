export const name="chats-thin";
export const id="dl_4dfad51befa54ff8aae1";
export const url=new URL("../icons/communication/chat-messages/chats/chats-thin.svg?v=964dd5a820d94343c45f8e0c555d4b3f4391c878cf49a47bc78cf152d32bdc2a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
