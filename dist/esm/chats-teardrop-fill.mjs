export const name="chats-teardrop-fill";
export const id="dl_e1612859c0a94c45a95a";
export const url=new URL("../icons/communication/chat-messages/chats-teardrop/chats-teardrop-fill.svg?v=7b920b3fc25819002e4a5c03f0126231bbbb82d0e5ff5b6efd933a2ca2c1ac48",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
