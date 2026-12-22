export const name="chats-teardrop-bold";
export const id="dl_2e83d42b8f554575afa4";
export const url=new URL("../icons/communication/chat-messages/chats-teardrop/chats-teardrop-bold.svg?v=99bc5e7ff60814f2a1fcd70f9d09c2ea402b24caff4884ab61281988f451be2a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
