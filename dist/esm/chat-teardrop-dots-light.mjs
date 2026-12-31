export const name="chat-teardrop-dots-light";
export const id="dl_3a2ee6648f7e49eaac82";
export const url=new URL("../icons/communication/chat-messages/chat-teardrop-dots/chat-teardrop-dots-light.svg?v=04005bd5ee597c8c619290d275e3ed8523f124f54c0b667ff8b53075369917ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
