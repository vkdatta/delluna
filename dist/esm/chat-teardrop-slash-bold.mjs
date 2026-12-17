export const name="chat-teardrop-slash-bold";
export const id="dl_0ca17d6116b24bac96e5";
export const url=new URL("../icons/communication/chat-messages/chat-teardrop-slash/chat-teardrop-slash-bold.svg?v=d7a13eb6cec271d94bf70788620bc46ac9aaac7f01f7e1c9403f96c8bcc82401",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
