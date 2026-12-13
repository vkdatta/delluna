export const name="chat-fill";
export const id="dl_d2258cfdf6d3427a9529";
export const url=new URL("../icons/communication/chat-messages/chat/chat-fill.svg?v=9c829216d81f48811237d82ba797992a26c6a726f70775c5c3a1df4915b731bf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
